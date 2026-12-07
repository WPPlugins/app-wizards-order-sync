/**
 * App Wizards Order Sync for Google Sheets and WooCommerce - receiver script.
 * Paste into your spreadsheet: Extensions > Apps Script, replace everything, Save,
 * then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 *
 * @OnlyCurrentDoc  Google is asked for access to this spreadsheet only, not to all your spreadsheets.
 */
var SECRET = '{{SECRET}}';
var VERSION = 1;

function doPost(e) {
  var data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false, error: 'Invalid JSON' });
  }
  if (!data || data.secret !== SECRET) {
    return reply({ ok: false, error: 'Wrong secret. Copy the script again from WooCommerce > Google Sheets.' });
  }
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(25000)) {
    return reply({ ok: false, error: 'Sheet busy, try again' });
  }
  try {
    return reply(upsert(SpreadsheetApp.getActiveSpreadsheet(), data));
  } catch (err) {
    return reply({ ok: false, error: String(err && err.message ? err.message : err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return reply({ ok: true, script: 'orders-to-google-sheets', version: VERSION });
}

function upsert(spreadsheet, data) {
  var name = String(data.sheet || 'Orders').slice(0, 90);
  var sheet = spreadsheet.getSheetByName(name) || spreadsheet.insertSheet(name);
  var headers = data.headers || [];
  var key = data.key || headers[0];
  var rows = data.rows || [];

  // Header row: create it, or add any columns that are missing. Never reorder or remove the merchant's own columns.
  var lastCol = sheet.getLastColumn();
  var current = lastCol > 0 && sheet.getLastRow() > 0 ? sheet.getRange(1, 1, 1, lastCol).getValues()[0] : [];
  var map = {};
  for (var i = 0; i < current.length; i++) {
    if (current[i] !== '') {
      map[String(current[i])] = i;
    }
  }
  var added = [];
  for (var h = 0; h < headers.length; h++) {
    if (!(headers[h] in map)) {
      map[headers[h]] = current.length;
      current.push(headers[h]);
      added.push(headers[h]);
    }
  }
  if (added.length) {
    var start = current.length - added.length + 1;
    sheet.getRange(1, start, 1, added.length).setValues([added]).setFontWeight('bold');
    if (sheet.getFrozenRows() < 1) {
      sheet.setFrozenRows(1);
    }
  }
  if (!(key in map)) {
    return { ok: false, error: 'Key column missing' };
  }

  var keyCol = map[key] + 1;
  var lastRow = sheet.getLastRow();
  var keys = lastRow > 1 ? sheet.getRange(2, keyCol, lastRow - 1, 1).getValues().map(function (r) { return String(r[0]); }) : [];
  var width = current.length;
  var updated = 0;
  var appended = 0;

  for (var r = 0; r < rows.length; r++) {
    var row = rows[r];
    var id = String(row[key]);
    var at = keys.indexOf(id);
    if (at >= 0) {
      var range = sheet.getRange(at + 2, 1, 1, width);
      var values = range.getValues()[0];
      for (var col in row) {
        if (col in map) {
          values[map[col]] = row[col];
        }
      }
      range.setValues([values]);
      updated++;
    } else {
      var fresh = [];
      for (var c = 0; c < width; c++) {
        fresh.push('');
      }
      for (var col2 in row) {
        if (col2 in map) {
          fresh[map[col2]] = row[col2];
        }
      }
      sheet.appendRow(fresh);
      keys.push(id);
      appended++;
    }
  }
  return { ok: true, updated: updated, appended: appended, version: VERSION };
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
