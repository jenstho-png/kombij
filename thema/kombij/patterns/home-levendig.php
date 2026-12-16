<?php
/**
 * Title: Startpagina, ontwerp levendig
 * Slug: kombij/home-levendig
 * Categories: kombij
 * Description: Een startpagina vol beeld: foto's met een zachte laag merkkleur erover, een collage en grote beeldvlakken.
 */

$plek = function ( $soort ) {
	return '<!-- wp:' . kbj_blok_attrs( 'kbj/plek', array( 'soort' => $soort ) ) . " /-->\n";
};

$foto = function ( $bestand, $alt, $klasse = '', $positie = '50% 50%', $verhouding = '4/5' ) {
	return kbj_groep( kbj_foto( $bestand, $alt, array( 'vorm' => 'recht', 'verhouding' => $verhouding, 'positie' => $positie ) ), 'kbj-hl-foto ' . $klasse );
};

// 1. De opening: een grote foto met een laag kerkblauw, en de kop met het licht van het glas erin.
echo kbj_sectie( // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
	$foto( 'drone-schip-glas.webp', 'Het schip van de kerk met de hoge ramen van glas-in-lood, de tussenverdieping met kamers en beneden de huiskamer', 'kbj-hl-tint kbj-hl-tint--nacht kbj-hl-open__achter', '50% 40%', '16/9' )
	. kbj_groep(
		kbj_kop( 1, 'Een <span class="kbj-glanstekst">warm huis,</span> voor als het thuis niet meer gaat.', 'kbj-schuif' )
		. kbj_p( 'Wonen, logeren en dagbesteding met zorg in een monumentaal gebouw in Maasbommel. Klein, huiselijk en dichtbij.', 'kbj-intro' )
		. kbj_knoppen(
			array(
				array( 'tekst' => 'Plan een rondleiding', 'url' => '/contact/' ),
				array( 'tekst' => 'Bekijk wat we doen', 'url' => '#aanbod', 'rand' => true ),
			)
		),
		'kbj-hl-open__tekst'
	),
	array( 'klasse' => 'kbj-hl kbj-hl-open', 'boven' => '30', 'onder' => '30' )
);

// 2. Het aanbod: drie hoge foto's, elk met een eigen kleur eroverheen.
$kaart = function ( $kleur, $bestand, $alt, $kop, $tekst, $url, $knop, $soort ) use ( $plek, $foto ) {
	return kbj_groep(
		$foto( $bestand, $alt, 'kbj-hl-tint kbj-hl-tint--' . $kleur, '50% 50%', '3/4' )
		. $plek( $soort )
		. kbj_groep(
			kbj_kop( 3, $kop )
			. kbj_p( $tekst )
			. kbj_knoppen( array( array( 'tekst' => $knop, 'url' => $url ) ) ),
			'kbj-hl-kaart__tekst'
		),
		'kbj-hl-kaart'
	);
};

echo kbj_sectie( // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
	kbj_kop( 2, 'Wat zoekt u voor uw naaste?', 'kbj-schuif', true )
	. kbj_p( 'Wonen, logeren of overdag komen. Alles in hetzelfde huis, met hetzelfde team.', 'kbj-intro', true )
	. kbj_groep(
		$kaart( 'kerk', 'lynn-kamer-bed.webp', 'Een lichte kamer met een bed en een hoog raam met glas-in-lood', 'Een nieuw thuis', 'Een eigen kamer, met 24-uurszorg.', '/wonen-met-zorg/', 'Wonen met zorg', 'wonen' )
		. $kaart( 'zee', 'lynn-kamer-fauteuil.webp', 'Een rustige logeerkamer met een fauteuil bij het raam', 'Even op adem komen', 'Uw naaste logeert een periode bij ons. U rust uit, wij zorgen.', '/logeren-met-zorg/', 'Logeren met zorg', 'logeren' )
		. $kaart( 'helder', 'lynn-sjoelen.webp', 'Gasten lachen samen bij het sjoelen', 'Gezellig de dag door', 'Koffie, bewegen en samen lunchen. Maandag tot en met vrijdag.', '/dagbesteding/', 'Dagbesteding', 'dagbesteding' ),
		'kbj-hl-kaarten'
	),
	array( 'klasse' => 'kbj-hl kbj-hl-aanbod', 'anker' => 'aanbod', 'boven' => '60', 'onder' => '50' )
);

// 3. De zin, groot over een foto met een laag nachtblauw.
echo kbj_sectie( // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
	$foto( 'shoot-vide-overzicht.webp', '', 'kbj-hl-tint kbj-hl-tint--nacht kbj-hl-band__beeld', '50% 45%', '21/9' )
	. kbj_p( 'Een eigen kamer, vaste gezichten <span class="kbj-hl-licht">en altijd iemand in de buurt.</span>', 'kbj-hl-band__zin' ),
	array( 'klasse' => 'kbj-hl kbj-hl-band', 'boven' => '30', 'onder' => '30' )
);

// 4. Een collage: zo ziet het er binnen uit.
echo kbj_sectie( // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
	kbj_groep(
		kbj_groep(
			kbj_kop( 2, 'Gebouwd in 1868. Nu weer vol leven.', 'kbj-schuif' )
			. kbj_p( 'Vroeger kwam het dorp hier samen. Nu wonen en logeren er mensen, en komen ouderen er overdag voor de dagbesteding. De hoge ramen en gewelven zijn gebleven.' )
			. kbj_knoppen( array( array( 'tekst' => 'Bekijk de geschiedenis', 'url' => '/geschiedenis/' ), array( 'tekst' => 'Ons verhaal', 'url' => '/over-ons/', 'rand' => true ) ) ),
			'kbj-hl-collage__tekst'
		)
		. $foto( 'shoot-gewelf-raam.webp', 'De gewelven en een hoog raam van het gebouw', 'kbj-hl-c1', '50% 50%', '4/3' )
		. $foto( 'shoot-toren.webp', 'De toren van het gebouw, van onderaf gezien', 'kbj-hl-c2 kbj-hl-tint kbj-hl-tint--glas', '50% 40%', '3/4' )
		. $foto( 'shoot-raam-detail.webp', 'Het glas-in-lood bovenin een raam', 'kbj-hl-c3', '50% 50%', '1/1' )
		. $foto( 'shoot-vide-kamers.webp', 'De tussenverdieping met de deuren van de kamers', 'kbj-hl-c4', '50% 60%', '4/3' )
		. kbj_lijst(
			array(
				'<strong>24/7</strong><span>zorg, dag en nacht</span>',
				'<strong>6</strong><span>plekken om te wonen</span>',
			),
			'kbj-hl-cijfers'
		),
		'kbj-hl-collage'
	),
	array( 'klasse' => 'kbj-hl kbj-hl-gebouw', 'boven' => '60', 'onder' => '60' )
);

// 5. Vergoed, op een foto met een laag zeegroen.
echo kbj_sectie( // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
	$foto( 'shoot-gewelf-lamp.webp', '', 'kbj-hl-tint kbj-hl-tint--kerk kbj-hl-vlak__beeld', '50% 50%', '21/9' )
	. kbj_groep(
		kbj_kop( 2, 'Goed nieuws: het wordt meestal vergoed.', 'kbj-schuif' )
		. kbj_p( 'Meestal via de WLZ, de WMO of een PGB. Wij zoeken samen met u uit welke regeling voor u geldt, en helpen met de aanvraag.' )
		. kbj_knoppen( array( array( 'tekst' => 'Zo werkt de vergoeding', 'url' => '/kosten-en-financiering/' ) ) ),
		'kbj-hl-vlak__tekst'
	),
	array( 'klasse' => 'kbj-hl kbj-hl-vlak', 'boven' => '30', 'onder' => '30' )
);

// 6. De familie: twee foto's die elkaar overlappen, de tekst ernaast in een kaart.
echo kbj_sectie( // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
	kbj_groep(
		kbj_groep(
			$foto( 'lynn-familie-vide.webp', 'Corrie, Chantal en Edwin op de tussenverdieping, onder de gewelven', 'kbj-hl-f1', '50% 60%', '4/5' )
			. '<!-- wp:kbj/raamlijn {"className":"kbj-hl-familie__raam"} /-->',
			'kbj-hl-familie__beelden'
		)
		. kbj_groep(
			kbj_kop( 2, 'Een familie. Geen instelling.', 'kbj-schuif' )
			. kbj_p( 'Een moeder, haar dochter en haar schoonzoon uit de regio begonnen KomBij samen. KomBij is bewust klein: iedereen kent elkaar bij naam.' )
			. kbj_knoppen( array( array( 'tekst' => 'Maak kennis met KomBij', 'url' => '/over-ons/' ) ) ),
			'kbj-hl-familie__tekst'
		),
		'kbj-hl-familie'
	),
	array( 'klasse' => 'kbj-hl kbj-hl-familiesectie', 'boven' => '60', 'onder' => '60' )
);
?>
<!-- wp:kbj/vacaturestrook {"vorm":"sectie"} /-->
<!-- wp:pattern {"slug":"kombij/vragen"} /-->
<!-- wp:pattern {"slug":"kombij/slot"} /-->
