// Neemt de opmaak van het WordPress-thema over, zodat de site er precies hetzelfde uitziet.
// In WordPress staan de paginaklassen (zoals "home") op <body>; hier op div.wp-site-blocks.
// Draai dit opnieuw na een wijziging in thema/kombij/assets/css/thema.css (en verklein.py).
import { readFileSync, writeFileSync, rmSync } from 'node:fs';

const bron = new URL('../../thema/kombij/assets/css/thema.min.css', import.meta.url);
let css = readFileSync(bron, 'utf8');

css = css
  .replaceAll('body.home .wp-site-blocks>', 'div.wp-site-blocks.home>')
  .replaceAll('body.home .wp-site-blocks >', 'div.wp-site-blocks.home >')
  .replaceAll('body.home', 'div:where(.wp-site-blocks).home')
  .replaceAll('body:not(.home)', 'div:where(.wp-site-blocks):not(.home)');

writeFileSync(new URL('../public/assets/css/thema.css', import.meta.url), css);
rmSync(new URL('../public/assets/css/thema.min.css', import.meta.url), { force: true });
console.log('thema.css', Math.round(css.length / 1024), 'kB');
