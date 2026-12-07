/* global jQuery, otgsAdmin */
( function ( $ ) {
	'use strict';

	$( document ).on( 'click', '.otgs-review-notice .notice-dismiss, .otgs-review-dismiss', function ( e ) {
		e.preventDefault();
		var $notice = $( this ).closest( '.otgs-review-notice' );
		$.post( otgsAdmin.ajaxUrl, {
			action: 'otgs_dismiss_review',
			nonce: otgsAdmin.nonce
		} );
		$notice.fadeOut();
	} );
}( jQuery ) );
