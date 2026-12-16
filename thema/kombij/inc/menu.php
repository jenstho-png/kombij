<?php
/**
 * De header: menu links, logo in het midden, menu rechts.
 *
 * Waarom dit een eigen blok is en geen losse blokken in de header: het
 * navigatieblok van WordPress kan niet om een logo heen gesplitst worden. Door
 * het menu hier zelf te tekenen kunnen we de items in tweeën delen en het logo
 * er precies tussen zetten.
 *
 * De klant beheert het menu gewoon in de site-editor onder "Hoofdmenu"; dit blok
 * leest datzelfde menu uit.
 *
 * @package kombij
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * De items uit het hoofdmenu.
 *
 * @return array[] Elk item heeft een label en een url.
 */
function kbj_menu_items() {
	$menus = get_posts(
		array(
			'post_type'      => 'wp_navigation',
			'posts_per_page' => 1,
			'post_status'    => 'publish',
			'orderby'        => 'ID',
			'order'          => 'ASC',
		)
	);

	if ( empty( $menus ) ) {
		return kbj_menu_uit_paginas();
	}

	$items = array();

	foreach ( parse_blocks( $menus[0]->post_content ) as $blok ) {
		if ( 'core/navigation-link' !== $blok['blockName'] || empty( $blok['attrs']['label'] ) ) {
			continue;
		}

		$items[] = array(
			'label' => (string) $blok['attrs']['label'],
			'url'   => isset( $blok['attrs']['url'] ) ? (string) $blok['attrs']['url'] : '#',
		);
	}

	/*
	 * WordPress maakt zelf een menu aan met alleen <!-- wp:page-list /--> erin
	 * zodra er ergens een navigatieblok staat en er nog geen menu is. Dan staan
	 * er geen losse links in, en vallen we terug op de pagina's zelf.
	 */
	if ( empty( $items ) ) {
		$items = kbj_menu_uit_paginas();
	}

	return $items;
}

/**
 * Menu-items afgeleid uit de pagina's, voor als er nog geen menu is ingericht.
 *
 * De juridische pagina's blijven eruit: die horen in de footer, niet bovenaan.
 *
 * @return array[]
 */
function kbj_menu_uit_paginas() {
	$items     = array(
		array(
			'label' => __( 'Home', 'kombij' ),
			'url'   => home_url( '/' ),
		),
	);
	$overslaan = array( 'home', 'privacyverklaring', 'algemene-voorwaarden', 'bedankt', 'sample-page' );

	foreach ( kbj_paginas() as $pagina ) {
		if ( '' === $pagina['menu'] || in_array( $pagina['slug'], $overslaan, true ) ) {
			continue;
		}

		$object = get_page_by_path( $pagina['slug'] );

		if ( ! $object ) {
			continue;
		}

		$items[] = array(
			'label' => $pagina['menu'],
			'url'   => (string) get_permalink( $object ),
		);
	}

	return $items;
}

/**
 * Tekent één lijst met menu-items.
 *
 * @param array  $items De items.
 * @param string $kant  'links' of 'rechts', puur voor de klasse.
 * @return string
 */
function kbj_menu_lijst( $items, $kant ) {
	if ( empty( $items ) ) {
		return '';
	}

	$html = '';

	foreach ( $items as $item ) {
		if ( ! empty( $item['kinderen'] ) ) {
			$html .= kbj_menu_groep( $item );
			continue;
		}

		$huidig = untrailingslashit( $item['url'] ) === untrailingslashit( kbj_huidige_url() );

		$html .= sprintf(
			'<li><a href="%1$s"%2$s data-tekst="%4$s">%3$s</a></li>',
			esc_url( $item['url'] ),
			$huidig ? ' aria-current="page"' : '',
			esc_html( $item['label'] ),
			esc_attr( $item['label'] )
		);
	}

	return sprintf( '<ul class="kbj-menu__lijst kbj-menu__lijst--%s">%s</ul>', esc_attr( $kant ), $html );
}

/**
 * Wonen, logeren, dagbesteding en de zoutkamer samen onder één kopje.
 *
 * Staan die pagina's los in het menu, dan worden ze hier gebundeld onder
 * "Aanbod", op de plek van de eerste. Zo blijft de balk rustig. De zoutkamer
 * komt erbij als die pagina bestaat.
 *
 * @param array[] $items De menu-items.
 * @return array[]
 */
function kbj_menu_groeperen( $items ) {
	$volgorde = array(
		'wonen-met-zorg'   => __( 'Wonen met zorg', 'kombij' ),
		'logeren-met-zorg' => __( 'Logeren met zorg', 'kombij' ),
		'dagbesteding'     => __( 'Dagbesteding', 'kombij' ),
		'zoutkamer'        => __( 'Zoutkamer', 'kombij' ),
	);

	$slug = function ( $url ) {
		return trim( (string) wp_parse_url( $url, PHP_URL_PATH ), '/' );
	};

	$kinderen = array();
	$plek     = null;
	$rest     = array();

	foreach ( $items as $item ) {
		$naam = $slug( $item['url'] );

		if ( isset( $volgorde[ $naam ] ) ) {
			$kinderen[ $naam ] = array(
				'label' => $volgorde[ $naam ],
				'url'   => $item['url'],
			);

			if ( null === $plek ) {
				$plek   = count( $rest );
				$rest[] = null;
			}

			continue;
		}

		$rest[] = $item;
	}

	// Minder dan twee onderdelen: geen kopje nodig.
	if ( count( $kinderen ) < 2 ) {
		return $items;
	}

	$zout = get_page_by_path( 'zoutkamer' );

	if ( ! isset( $kinderen['zoutkamer'] ) && $zout && 'publish' === $zout->post_status ) {
		$kinderen['zoutkamer'] = array(
			'label' => $volgorde['zoutkamer'],
			'url'   => (string) get_permalink( $zout ),
		);
	}

	$geordend = array();

	foreach ( array_keys( $volgorde ) as $naam ) {
		if ( isset( $kinderen[ $naam ] ) ) {
			$geordend[] = $kinderen[ $naam ];
		}
	}

	$rest[ $plek ] = array(
		'label'    => __( 'Aanbod', 'kombij' ),
		'url'      => '#',
		'kinderen' => $geordend,
	);

	return $rest;
}

/**
 * Een kopje met een uitklapmenu eronder.
 *
 * @param array $groep Label en kinderen.
 * @return string
 */
function kbj_menu_groep( $groep ) {
	$nu    = untrailingslashit( kbj_huidige_url() );
	$sub   = '';
	$actief = false;

	foreach ( $groep['kinderen'] as $kind ) {
		$huidig = untrailingslashit( $kind['url'] ) === $nu;
		$actief = $actief || $huidig;

		$sub .= sprintf(
			'<li><a href="%1$s"%2$s>%3$s</a></li>',
			esc_url( $kind['url'] ),
			$huidig ? ' aria-current="page"' : '',
			esc_html( $kind['label'] )
		);
	}

	return sprintf(
		'<li class="kbj-menu__groep%1$s"><button class="kbj-menu__kopje" type="button" aria-expanded="false" data-tekst="%2$s"><span>%2$s</span><svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true" focusable="false"><path d="M2 4.5 6 8l4-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button><ul class="kbj-menu__sub">%3$s</ul></li>',
		$actief ? ' is-actief' : '',
		esc_html( $groep['label'] ),
		$sub
	);
}

/**
 * Het logo in de header: het icoon met het woordmerk ernaast.
 *
 * Het staande logo uit het merkboek is te hoog voor een balk van 76 pixels.
 * Daarom staat hier een liggende versie, samengesteld uit dezelfde vormen: het
 * glas-in-loodicoon en het woordmerk KomBij, in de originele merkkleuren.
 *
 * Het staat als SVG in de pagina, zodat het glas zich kan opbouwen (zie de CSS
 * onder .kbj-menu__logo). De kleuren staan vast in de vormen: het logo kleurt
 * niet mee met de tekst eromheen.
 *
 * @return string
 */
function kbj_header_logo() {
	$naam    = kbj_optie( 'bedrijf', (string) get_bloginfo( 'name' ) );
	$bestand = KBJ_DIR . '/assets/beeld/logo-balk.svg';
	$svg     = is_readable( $bestand ) ? (string) file_get_contents( $bestand ) : ''; // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents

	if ( '' === $svg ) {
		return sprintf(
			'<a class="kbj-menu__logo" href="%1$s" rel="home">%2$s</a>',
			esc_url( home_url( '/' ) ),
			esc_html( $naam )
		);
	}

	// Het glas van binnen naar buiten laten vallen: volgorde op afstand tot het midden van het icoon.
	$afstand = array();

	preg_match_all( '#<path d="([^"]+)" fill="(\#(?:72B6BE|B0E1F1|1E7CB3))"/>#i', $svg, $glas, PREG_SET_ORDER );

	foreach ( $glas as $nummer => $ruit ) {
		preg_match_all( '#(-?[\d.]+)[ ,](-?[\d.]+)#', $ruit[1], $punten );
		$x = array_sum( array_map( 'floatval', $punten[1] ) ) / max( 1, count( $punten[1] ) );
		$y = array_sum( array_map( 'floatval', $punten[2] ) ) / max( 1, count( $punten[2] ) );

		$afstand[ $nummer ] = hypot( $x - 118.4, $y - 115.6 );
	}

	asort( $afstand );
	$volgorde = array_flip( array_keys( $afstand ) );
	$teller   = 0;

	$svg = preg_replace_callback(
		'#<path d="([^"]+)" fill="(\#(?:72B6BE|B0E1F1|1E7CB3))"/>#i',
		function ( $m ) use ( $volgorde, &$teller ) {
			return sprintf( '<path class="kbj-logoraam__glas" style="--i:%1$d" d="%2$s" fill="%3$s"/>', $volgorde[ $teller++ ], $m[1], $m[2] );
		},
		$svg
	);

	// Het lood, en het woordmerk als eigen groep.
	$svg = preg_replace( '#<path (d="[^"]+" fill="\#0A2444"/>)#i', '<path class="kbj-logoraam__lood" $1', $svg, 1 );
	$svg = str_replace( '<g transform=', '<g class="kbj-logo__woord" transform=', $svg );

	// Een glans die één keer over het icoon glijdt, binnen de vorm van het icoon.
	$vorm = '';

	foreach ( $glas as $ruit ) {
		$vorm .= $ruit[1];
	}

	$glans = '<defs><clipPath id="kbj-logo-vorm"><path d="' . $vorm . '"/></clipPath><linearGradient id="kbj-logo-glans" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>'
		. '<g clip-path="url(#kbj-logo-vorm)"><rect class="kbj-logoraam__glans" x="-90" y="-40" width="70" height="320" fill="url(#kbj-logo-glans)" transform="rotate(20 118 116)"/></g>';

	$svg = preg_replace( '#</svg>\s*$#', $glans . '</svg>', trim( $svg ) );
	$svg = preg_replace( '#<svg\b#', '<svg class="kbj-logo" role="img" aria-label="' . esc_attr( $naam ) . '" focusable="false"', $svg, 1 );

	return sprintf(
		'<a class="kbj-menu__logo" href="%1$s" rel="home">%2$s</a>',
		esc_url( home_url( '/' ) ),
		$svg
	);
}

/**
 * Het telefoonnummer als link, voor in de balk en onderaan elke pagina.
 *
 * Voor de doelgroep van KomBij is bellen de gewoonste volgende stap. Daarom
 * staat het nummer altijd in beeld, ook op de telefoon waar het menu dicht is.
 *
 * @param string $klasse Klasse op de link.
 * @param bool   $tekst  Het nummer tonen, of alleen het icoon.
 * @return string
 */
function kbj_bel_link( $klasse, $tekst = true ) {
	$nummer = kbj_optie( 'telefoon' );

	if ( '' === $nummer ) {
		return '';
	}

	return sprintf(
		'<a class="%1$s" href="tel:%2$s">%3$s<span%4$s>%5$s</span></a>',
		esc_attr( $klasse ),
		esc_attr( preg_replace( '/[^\d+]/', '', $nummer ) ),
		kbj_icoon_telefoon(),
		$tekst ? '' : ' class="screen-reader-text"',
		esc_html( $tekst ? $nummer : sprintf( /* translators: %s: telefoonnummer. */ __( 'Bel %s', 'kombij' ), $nummer ) )
	);
}

/**
 * Een klein telefoonicoon, in de kleur van de tekst.
 *
 * @return string
 */
function kbj_icoon_telefoon() {
	return '<svg class="kbj-icoon kbj-icoon--bel" aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.6 4.2 2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L7.6 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7a2 2 0 0 1 1.7 2z"/><path class="kbj-icoon__golf" d="M15 2.5a6.5 6.5 0 0 1 6.5 6.5M15 6a3 3 0 0 1 3 3"/></svg>';
}

/**
 * De hele header: logo links, menu en de twee oproepen rechts.
 *
 * @return string
 */
function kbj_render_header() {
	$items   = kbj_menu_groeperen( kbj_menu_items() );
	$contact = get_page_by_path( 'contact' );

	$oproep = sprintf(
		'<a class="kbj-menu__cta" href="%s">%s</a>',
		esc_url( $contact ? get_permalink( $contact ) : home_url( '/contact/' ) ),
		esc_html__( 'Kom kennismaken', 'kombij' )
	);

	// Staan er vacatures open, dan komt er in het telefoonmenu een regel bij.
	$werk      = '';
	$vacatures = function_exists( 'kbj_vacatures_open' ) ? kbj_vacatures_open() : array();

	if ( $vacatures ) {
		$aantal = count( $vacatures );
		$werk   = sprintf(
			'<a class="kbj-menu__werk" href="%1$s"><span>%2$s</span><span class="kbj-menu__teller">%3$s</span></a>',
			esc_url( home_url( '/werken-bij/' ) ),
			esc_html__( 'Werken bij KomBij', 'kombij' ),
			esc_html( sprintf( /* translators: %d: aantal vacatures. */ _n( '%d vacature', '%d vacatures', $aantal, 'kombij' ), $aantal ) )
		);
	}

	return sprintf(
		'<div %1$s><nav class="kbj-menu" aria-label="%2$s">'
			. '%3$s'
			. '<div class="kbj-menu__snel">%4$s'
			. '<button class="kbj-menu__knop" type="button" aria-expanded="false" aria-controls="kbj-menu-paneel">'
				. '<span class="kbj-menu__streep" aria-hidden="true"></span>'
				. '<span class="kbj-menu__woord">%5$s</span>'
			. '</button></div>'
			. '<div class="kbj-menu__binnen" id="kbj-menu-paneel">'
				. '%6$s%10$s'
				. '<div class="kbj-menu__rechts">%7$s%8$s%9$s</div>'
			. '</div>'
		. '</nav></div>',
		get_block_wrapper_attributes( array( 'class' => 'kbj-header' ) ),
		esc_attr__( 'Hoofdmenu', 'kombij' ),
		kbj_header_logo(),
		kbj_bel_link( 'kbj-menu__bel-icoon', false ),
		esc_html__( 'Menu', 'kombij' ),
		kbj_menu_lijst( $items, 'hoofd' ),
		kbj_bel_link( 'kbj-menu__bel' ),
		$oproep,
		kbj_bordje(),
		$werk
	);
}
