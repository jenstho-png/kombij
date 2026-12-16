/*
 * Veegrijen op de telefoon.
 *
 * Een rij kaarten die opzij doorloopt, krijgt eronder stippen en de tekst
 * "Veeg voor meer". Komt de rij voor het eerst in beeld, dan schuift hij even
 * een stukje op en terug, zodat je ziet dat hij beweegt. Past alles op het
 * scherm, dan staat er niets.
 */
( function () {
	'use strict';

	var rijen = [];
	var rustig = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

	function isRij( el ) {
		var stijl = window.getComputedStyle( el );
		return /(auto|scroll)/.test( stijl.overflowX ) && el.children.length > 1 && 'PRE' !== el.tagName && 'TABLE' !== el.tagName;
	}

	function maak( rij ) {
		var balk = document.createElement( 'div' );
		var stippen = document.createElement( 'span' );
		var tekst = document.createElement( 'span' );
		var aantal = Math.min( rij.children.length, 8 );

		balk.className = 'kbj-veeg';
		balk.setAttribute( 'aria-hidden', 'true' );
		stippen.className = 'kbj-veeg__stippen';
		tekst.className = 'kbj-veeg__tekst';
		tekst.textContent = 'Veeg voor meer';

		for ( var i = 0; i < aantal; i++ ) {
			var stip = document.createElement( 'span' );
			stip.className = 'kbj-veeg__stip';
			stippen.appendChild( stip );
		}

		balk.appendChild( stippen );
		balk.appendChild( tekst );
		rij.parentNode.insertBefore( balk, rij.nextSibling );

		return { rij: rij, balk: balk, stippen: stippen.children, geduwd: false };
	}

	function stand( item ) {
		var rij = item.rij;
		var ruimte = rij.scrollWidth - rij.clientWidth;
		var past = ruimte < 8;

		item.balk.classList.toggle( 'is-actief', ! past );

		if ( past ) {
			return;
		}

		var deel = rij.scrollLeft / ruimte;
		var nu = Math.round( deel * ( item.stippen.length - 1 ) );

		Array.prototype.forEach.call( item.stippen, function ( stip, i ) {
			stip.classList.toggle( 'is-nu', i === nu );
		} );

		item.balk.classList.toggle( 'is-einde', deel > 0.96 );
	}

	function duw( item ) {
		if ( item.geduwd || rustig || ! item.balk.classList.contains( 'is-actief' ) || item.rij.scrollLeft > 4 ) {
			return;
		}

		item.geduwd = true;
		item.rij.scrollBy( { left: 56, behavior: 'smooth' } );
		window.setTimeout( function () {
			item.rij.scrollBy( { left: -56, behavior: 'smooth' } );
		}, 520 );
	}

	function start() {
		var kandidaten = document.querySelectorAll( 'main *' );

		Array.prototype.forEach.call( kandidaten, function ( el ) {
			if ( isRij( el ) && ! el.closest( '.kbj-menu' ) ) {
				rijen.push( maak( el ) );
			}
		} );

		rijen.forEach( function ( item ) {
			stand( item );
			item.rij.addEventListener( 'scroll', function () {
				stand( item );
			}, { passive: true } );
		} );

		window.addEventListener( 'resize', function () {
			rijen.forEach( stand );
		}, { passive: true } );

		if ( 'IntersectionObserver' in window ) {
			var wachter = new IntersectionObserver( function ( items ) {
				items.forEach( function ( ding ) {
					if ( ding.isIntersecting ) {
						rijen.forEach( function ( item ) {
							if ( item.rij === ding.target ) {
								window.setTimeout( function () {
									duw( item );
								}, 450 );
							}
						} );
						wachter.unobserve( ding.target );
					}
				} );
			}, { threshold: 0.6 } );

			rijen.forEach( function ( item ) {
				wachter.observe( item.rij );
			} );
		}
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', start );
	} else {
		start();
	}
}() );
