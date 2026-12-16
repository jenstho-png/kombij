/*
 * De balk bovenaan.
 *
 * Twee dingen: het menu op de telefoon open- en dichtklappen, en de echte
 * hoogte van de balk doorgeven aan de CSS. Dat tweede is nodig omdat een anker
 * anders precies onder de balk landt, en dan lijkt de kop te ontbreken. De
 * hoogte schatten met vw gaat mis zodra het menu over twee regels valt.
 */
( function () {
	'use strict';

	var header = document.querySelector( '.kbj-header' );
	var menu = document.querySelector( '.kbj-menu' );

	if ( ! header || ! menu ) {
		return;
	}

	var knop = menu.querySelector( '.kbj-menu__knop' );
	var paneel = menu.querySelector( '.kbj-menu__binnen' );

	function kophoogte() {
		var hoogte = Math.round( header.getBoundingClientRect().height );

		if ( hoogte > 0 ) {
			document.documentElement.style.setProperty( '--kbj-kophoogte', hoogte + 'px' );
		}
	}

	kophoogte();

	// Zodra je scrolt krijgt de balk een schaduw en wordt het logo iets kleiner.
	var gescrold = false;

	function scrolstand() {
		var nu = window.scrollY > 12;

		if ( nu !== gescrold ) {
			gescrold = nu;
			header.classList.toggle( 'is-gescrold', nu );
		}
	}

	scrolstand();
	window.addEventListener( 'scroll', scrolstand, { passive: true } );

	window.addEventListener( 'resize', kophoogte, { passive: true } );
	window.addEventListener( 'load', kophoogte );

	if ( document.fonts && document.fonts.ready ) {
		// Een andere letter is een andere regelhoogte, dus opnieuw meten.
		document.fonts.ready.then( kophoogte );
	}

	// Het kopje Aanbod: openen en sluiten met klikken, Escape of ernaast klikken.
	Array.prototype.forEach.call( menu.querySelectorAll( '.kbj-menu__groep' ), function ( groep ) {
		var kopje = groep.querySelector( '.kbj-menu__kopje' );

		function open( ja ) {
			groep.classList.toggle( 'is-open', ja );
			kopje.setAttribute( 'aria-expanded', ja ? 'true' : 'false' );
		}

		kopje.addEventListener( 'click', function () {
			open( ! groep.classList.contains( 'is-open' ) );
		} );

		document.addEventListener( 'click', function ( e ) {
			if ( ! groep.contains( e.target ) ) {
				open( false );
			}
		} );

		groep.addEventListener( 'keydown', function ( e ) {
			if ( 'Escape' === e.key ) {
				open( false );
				kopje.focus();
			}
		} );
	} );

	if ( ! knop || ! paneel ) {
		return;
	}

	var stand = 0;

	function zet( open ) {
		menu.dataset.open = open ? 'ja' : 'nee';
		knop.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
		knop.setAttribute( 'aria-label', open ? 'Menu sluiten' : 'Menu openen' );
		// De pagina eronder staat stil zolang het menu open is, en blijft
		// daarna op dezelfde plek staan.
		var body = document.body;

		if ( open && ! document.documentElement.classList.contains( 'kbj-menu-open' ) ) {
			kophoogte();
			stand = window.scrollY;
			body.style.top = -stand + 'px';
			document.documentElement.classList.add( 'kbj-menu-open' );
		} else if ( ! open && document.documentElement.classList.contains( 'kbj-menu-open' ) ) {
			document.documentElement.classList.remove( 'kbj-menu-open' );
			body.style.top = '';
			window.scrollTo( { top: stand, left: 0, behavior: 'instant' } );
		}
	}

	zet( false );

	knop.addEventListener( 'click', function () {
		zet( 'ja' !== menu.dataset.open );
	} );

	// Escape sluit hem, net als overal.
	document.addEventListener( 'keydown', function ( e ) {
		if ( 'Escape' === e.key && 'ja' === menu.dataset.open ) {
			zet( false );
			knop.focus();
		}
	} );

	// Een link aanklikken sluit het paneel, anders blijft hij over de pagina hangen.
	paneel.addEventListener( 'click', function ( e ) {
		if ( e.target.closest( 'a' ) ) {
			zet( false );
		}
	} );

	// Wordt het scherm breed genoeg, dan hoort het paneel weer een rij te zijn.
	window.addEventListener(
		'resize',
		function () {
			if ( window.innerWidth > 1199 ) {
				zet( false );
			}
		},
		{ passive: true }
	);
}() );
