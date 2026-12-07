/* Copy the Apps Script to the clipboard. */
/* global otgsSetup */
( function () {
	'use strict';
	document.querySelectorAll( '.otgs-copy' ).forEach( function ( button ) {
		button.addEventListener( 'click', function () {
			var area = document.getElementById( button.getAttribute( 'data-target' ) );
			if ( ! area ) {
				return;
			}
			var done = function () {
				var label = button.textContent;
				button.textContent = ( window.otgsSetup && otgsSetup.copied ) || 'Copied';
				setTimeout( function () {
					button.textContent = label;
				}, 1500 );
			};
			if ( navigator.clipboard && navigator.clipboard.writeText ) {
				navigator.clipboard.writeText( area.value ).then( done, function () {
					area.select();
					document.execCommand( 'copy' );
					done();
				} );
			} else {
				area.select();
				document.execCommand( 'copy' );
				done();
			}
		} );
	} );
}() );
