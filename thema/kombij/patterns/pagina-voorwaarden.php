<?php
/**
 * Title: Pagina voorwaarden
 * Slug: kombij/pagina-voorwaarden
 * Categories: kombij
 * Description: De voorwaarden, de huisregels en het privacyreglement, als pdf.
 */

$pdf = function ( $bestand ) {
	return esc_url( KBJ_URI . '/assets/documenten/' . $bestand );
};

echo kbj_sectie( // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
	kbj_lijst(
		array(
			'<strong>Voorwaarden logeren</strong><span>Wat u van ons mag verwachten, en wij van u. <a href="' . $pdf( 'algemene-voorwaarden-logeren.pdf' ) . '">Download (pdf)</a></span>',
			'<strong>Huisregels</strong><span>Zo houden we het samen prettig in huis. <a href="' . $pdf( 'huisregels.pdf' ) . '">Download (pdf)</a></span>',
			'<strong>Privacyreglement</strong><span>Hoe we met uw gegevens omgaan. <a href="' . $pdf( 'privacyreglement.pdf' ) . '">Download (pdf)</a></span>',
		),
		'kbj-regelingen kbj-regelingen--vrij kbj-mensen'
	)
	. kbj_p( 'Heeft u een vraag over een van deze documenten? Mail naar ' . kbj_mail_link() . ' of bel ' . esc_html( kbj_tel_tekst() ) . '.' ),
	array( 'boven' => '50' )
);

echo kbj_sectie( // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
	kbj_kop( 2, 'Cookies' )
	. kbj_p( 'Deze website plaatst geen cookies om u te volgen en gebruikt geen advertenties of bezoekersstatistieken van anderen. Uw browser onthoudt alleen twee kleine dingen, zodat de site prettig werkt: dat de animatie van het logo al is getoond, en dat u een melding heeft weggeklikt.' )
	. kbj_p( 'Staat er een video op een pagina, dan wordt die pas geladen als u zelf op afspelen klikt. Dat gaat via de privacyvriendelijke versie van YouTube.' ),
	array( 'boven' => '20' )
);
