=== App Wizards Order Sync for Google Sheets and WooCommerce ===
Contributors: appwizards, freemius
Tags: woocommerce, google sheets, export orders, spreadsheet, order report
Requires at least: 6.6
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.1.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Every WooCommerce order in a Google Sheet, automatically. Rows update when an order changes status or is refunded. No Google Cloud project needed.

== Description ==

App Wizards Order Sync, from [Plugin Wizards](https://pluginwizards.com), is a live export of your WooCommerce orders to a spreadsheet: a Google Sheets integration for packing lists, accounting, or sharing with people who should not have WordPress access, kept in sync as orders change.

Setup takes about two minutes: paste a small script into your sheet (Extensions > Apps Script), deploy it as a web app, and paste its URL into WooCommerce. There is no Google Cloud project, no API key and no OAuth app to create. The script contains a secret only your store knows, so nobody else can write to your sheet.

* New orders added to your sheet as they arrive, in the background.
* The same row updates when the order changes status or is refunded, so the sheet always matches WooCommerce.
* Your own columns and notes in the sheet are never moved or overwritten.
* 21 columns for every order: order ID and number, date, status, customer, email, phone, country, city, items, item count, subtotal, discount, shipping, tax, refunded, total, currency, payment and shipping method, and customer note.
* Choose which statuses add an order to the sheet.
* Spreadsheet-safe: text that looks like a formula is stored as text, phone numbers keep their leading zeros, and amounts stay numbers you can sum.
* Automatic retries if Google is busy, plus a test button and an activity log.
* No limit on the number of orders.

**Pro version**

[The Pro version](https://pluginwizards.com/plugins/orders-to-google-sheets/) adds:

* Choose which columns are sent and in what order.
* Nine more columns: company, billing and shipping address, coupons, customer ID, transaction ID, paid and completed dates, and a link to the order.
* Any order meta field as a column, e.g. a delivery date or gift message from another plugin.
* Send the orders you already have, for any date range and statuses, without duplicating rows.

Everything listed above the Pro version is free, for as many orders as your store takes.

Google Sheets is a trademark of Google LLC and WooCommerce is a trademark of WooCommerce, Inc. This plugin is made by Plugin Wizards and is not affiliated with or endorsed by either company.

== Installation ==

1. Upload the plugin to `/wp-content/plugins/` or install it from the Plugins screen.
2. Activate it. WooCommerce 9.0 or newer must be active.
3. Go to WooCommerce > Google Sheets and follow the two steps on the screen.

== Frequently Asked Questions ==

= Why Apps Script instead of a Google login? =

It needs no Google Cloud project or app review, works with any Google account including Workspace, and the script runs inside your own spreadsheet, so your data goes straight from your store to your sheet.

= The test says Google refused the request, or did not return the script reply =

The web app must be deployed with "Who has access" set to "Anyone", not "Only myself" or "Anyone with a Google Account". In Apps Script, open Deploy > Manage deployments, edit the deployment, and change the access. Anyone with the URL still needs your secret to write.

= The test says Google could not find this web app =

The Web app URL is wrong, or the deployment was archived. In Apps Script, open Deploy > Manage deployments and copy the URL of the active deployment, or create a new deployment and paste its URL into WooCommerce > Google Sheets.

= I changed the script. Do I need a new URL? =

If you create a new deployment, yes. If you edit the existing deployment and choose a new version, the URL stays the same.

= Can I add my own columns to the sheet? =

Yes. Add columns anywhere. The plugin only writes to its own columns, matched by header name.

= Can I edit the sheet to change an order? =

No. The sync is one-way, from WooCommerce to the sheet. Edit orders in WooCommerce and the row updates; editing a cell changes nothing in the store.

= Does it sync products or customers? =

No, orders only. Customer details appear as columns on each order's row.

= Can several stores share one spreadsheet? =

Yes. Each store syncs to the tab name you set under WooCommerce > Google Sheets, so give each store its own tab. Order IDs would clash if two stores wrote to one tab.

= What happens if I delete a row in the sheet? =

Rows are matched by order ID. A deleted row is added again the next time that order changes.

= Does it send the orders I already have? =

The free version sends orders from the moment it is connected: each order is added when it reaches a status you chose, and its row is updated afterwards. Sending the orders you already have, for a date range, is part of the Pro version.

= Can I choose the columns? =

The free version sends a fixed set of 21 columns. You can hide or move them in the sheet itself, and add your own next to them. Choosing and ordering the columns in the plugin, nine more columns and order meta fields are part of the Pro version.


= Does it work with High-Performance Order Storage? =

Yes. The plugin declares HPOS compatibility and reads orders through the WooCommerce order API, so it works in either storage mode.

== External services ==

**Google Sheets, through Google Apps Script.** The plugin sends your orders to a Google Apps Script web app that you create yourself, inside your own spreadsheet and Google account. Nothing is sent until you paste that web app's URL on the settings screen.

* What is sent: one row per order with the columns listed on the settings screen (order number, date, status, the customer's name, email, phone, country and city, the items, amounts, payment and shipping method, and the customer's note), the name of the sheet tab, and the secret that proves the request comes from your store.
* When: when an order reaches a status you chose, each time it later changes status or is refunded, and when you click "Test connection" (the test sends no order).
* Where: to the `script.google.com` address you pasted, and to `script.googleusercontent.com`, where Google returns the script's answer.

Google: [terms of service](https://policies.google.com/terms) and [privacy policy](https://policies.google.com/privacy). Apps Script: [additional terms](https://developers.google.com/apps-script/terms).

**Freemius.** This plugin includes the Freemius SDK. Nothing is sent to Freemius unless you choose "Allow & Continue" on the screen shown after activation. "Skip" keeps the plugin fully working and sends nothing.

If you allow it, Freemius receives, as that screen lists before you choose:

* Your WordPress user's first and last name and email address.
* The site's address and title, its WordPress and PHP versions and its language.
* This plugin's version, and whether it is active or was uninstalled.
* The names, versions and active state of the site's plugins and themes.

We use this to see which versions are in use and to send security notices. Freemius also handles the licence if you buy the Pro version. No order or customer data goes to Freemius.

Freemius: [terms of service](https://freemius.com/terms/) and [privacy policy](https://freemius.com/privacy/).

== Screenshots ==

1. The two-step setup: paste the script into your sheet, then paste its web app URL here.
2. Connected: the columns each order is sent with, and a log of every delivery.

== Changelog ==

= 1.1.0 =
* First release on WordPress.org.
