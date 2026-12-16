<?php
/**
 * Title: Het gebouw
 * Slug: kombij/gebouw
 * Categories: kombij
 * Description: Het monumentale gebouw op een nachtblauw vlak: een grote, brede foto met de tekst eronder.
 */

$kop   = kbj_kop( 2, 'Gebouwd in 1868. Nu weer vol leven.', 'kbj-schuif' );
$tekst = kbj_p( 'Vroeger kwam het dorp hier samen. Nu wonen en logeren er mensen, en komen ouderen er overdag voor de dagbesteding. De hoge ramen en gewelven zijn gebleven.' )
	. kbj_lijst(
		array(
			'<strong>1868</strong>gebouwd',
			'<strong>6</strong>woonplekken',
			'<strong>24/7</strong>zorg dichtbij',
		),
		'kbj-gebouw__feiten'
	)
	. kbj_knoppen( array( array( 'tekst' => 'Bekijk de geschiedenis', 'url' => '/geschiedenis/' ), array( 'tekst' => 'Ons verhaal', 'url' => '/over-ons/', 'rand' => true ) ) );

// De foto groot en breed bovenaan, de tekst eronder in twee kolommen.
$beeld = kbj_foto( 'shoot-toren-boom.webp', 'De toren van het monumentale gebouw van KomBij in Maasbommel', array( 'vorm' => 'recht', 'verhouding' => '21/9', 'positie' => '50% 30%' ) );

echo kbj_sectie( // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
	$beeld . kbj_groep( $kop . kbj_groep( $tekst, 'kbj-gebouw__tekst' ), 'kbj-gebouw__binnen kbj-gebouw__binnen--breed' ),
	array(
		'achtergrond' => 'nachtblauw',
		'klasse'      => 'kbj-gebouw kbj-lood',
	)
);
