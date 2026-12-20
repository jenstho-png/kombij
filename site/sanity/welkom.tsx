// Het welkomstscherm in de Studio, in de CREAjt-huisstijl.
import { HomeIcon } from '@sanity/icons/Home';
import type { Tool } from 'sanity';

const STAPPEN = [
  'Kies links de pagina die u wilt aanpassen.',
  'Klik op een tekst en typ de nieuwe tekst.',
  'Wilt u een andere foto? Klik op de foto en upload een nieuwe.',
  'Klaar? Klik rechtsonder op Publiceren.',
  'Binnen een minuut staat de wijziging op uw website.',
];

const knop: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: 8, padding: '12px 20px', borderRadius: 999,
  fontWeight: 500, textDecoration: 'none', fontSize: 15,
};

function Welkom() {
  return (
    <div style={{ minHeight: '100%', background: '#F4F3F0 url(/studio/papier-licht.webp)', fontFamily: 'Roboto, sans-serif', color: '#171A24', padding: '48px 20px' }}>
      <div style={{ maxWidth: 680, margin: '0 auto', display: 'grid', gap: 28 }}>
        <img src="/studio/creajt-logo-donker.svg" alt="CREAjt" style={{ height: 34, width: 'auto', justifySelf: 'start' }} />
        <div style={{ background: '#FFFFFF', borderRadius: 18, padding: '32px 28px', border: '1px solid #E8E6E1', display: 'grid', gap: 22 }}>
          <h1 style={{ margin: 0, fontWeight: 900, fontSize: 30, lineHeight: 1.15 }}>Welkom bij de website van KomBij Maasbommel.</h1>
          <p style={{ margin: 0, fontSize: 17, color: '#6B7280' }}>Hier past u zelf uw teksten en foto&apos;s aan.</p>
          <div style={{ display: 'grid', gap: 12 }}>
            <h2 style={{ margin: 0, fontWeight: 800, fontSize: 19 }}>Zo past u uw website aan</h2>
            <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 10 }}>
              {STAPPEN.map((s, i) => (
                <li key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', fontSize: 16, lineHeight: 1.5 }}>
                  <span style={{ flex: '0 0 30px', height: 30, borderRadius: 999, background: '#EEF1F9', color: '#3C58A4', fontWeight: 800, display: 'grid', placeItems: 'center' }}>{i + 1}</span>
                  <span style={{ paddingTop: 3 }}>{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a href="/studio/structure" style={{ ...knop, background: '#3C58A4', color: '#FFFFFF' }}>Naar de pagina&apos;s</a>
            <a href="/" target="_blank" rel="noopener" style={{ ...knop, background: '#EEF1F9', color: '#24397A' }}>Bekijk de website</a>
          </div>
        </div>
        <div style={{ background: '#24397A', color: '#FFFFFF', borderRadius: 18, padding: '24px 28px', display: 'grid', gap: 14 }}>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.5, color: '#DBE2F6' }}>
            Komt u er niet uit? Stuur CREAjt een bericht via WhatsApp of mail, dan helpen we u verder.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a href="https://wa.me/31644639382" target="_blank" rel="noopener" style={{ ...knop, background: '#FFFFFF', color: '#24397A' }}>WhatsApp</a>
            <a href="mailto:info@creajt.nl" style={{ ...knop, background: 'transparent', color: '#FFFFFF', border: '1px solid #DBE2F6' }}>info@creajt.nl</a>
          </div>
        </div>
        <p style={{ margin: 0, textAlign: 'center', fontSize: 13, color: '#6B7280' }}>
          Gemaakt door <a href="https://www.creajt.nl" target="_blank" rel="noopener" style={{ color: '#3C58A4', textDecoration: 'none', fontWeight: 500 }}>CREAjt</a>
        </p>
      </div>
    </div>
  );
}

export const welkomTool: Tool = { name: 'welkom', title: 'Welkom', icon: HomeIcon, component: Welkom };
