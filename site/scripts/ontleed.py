"""
Zet de HTML van elke pagina om in bewerkbare blokken voor Sanity.

Elke sectie van een pagina wordt een blok met een vast sjabloon (de opmaak, die
de eigenaren niet zien) en een lijst velden: teksten, knoppen, links, foto's en
lijsten (vragen, kaarten, punten) waar items aan toegevoegd kunnen worden.
De site tekent het sjabloon met de velden weer in, zodat de opmaak precies gelijk
blijft aan de goedgekeurde site.

Draai:  python3 scripts/ontleed.py   (leest en schrijft inhoud/paginas/*.json)
"""
import json, glob, re, hashlib
from bs4 import BeautifulSoup, NavigableString, Tag, Comment

INLINE_MARK = {'strong': 'strong', 'b': 'strong', 'em': 'em', 'i': 'em'}
SPAN_MARK = {'kbj-hl-licht': 'licht', 'kbj-glanstekst': 'glans'}
NIET_INVULLEN = {'svg', 'script', 'style', 'template', 'input', 'textarea', 'select', 'form'}

class Teller:
    def __init__(self): self.n = 0
    def __call__(self, p='v'):
        self.n += 1; return f'{p}{self.n}'

def sleutel(*delen):
    return hashlib.md5('|'.join(map(str, delen)).encode()).hexdigest()[:12]

def heeft_tekst(el):
    return any(isinstance(c, NavigableString) and not isinstance(c, Comment) and c.strip() for c in el.children)

def inline_ok(el):
    """Alle nakomelingen zijn opmaak die we in een tekstveld kunnen bewaren."""
    for d in el.descendants:
        if isinstance(d, Comment): return False
        if not isinstance(d, Tag): continue
        if d.name == 'br': continue
        if d.name in INLINE_MARK and not d.attrs: continue
        if d.name == 'span' and d.get('class') and set(d['class']) <= set(SPAN_MARK) | {'kbj-kombij'} and set(d.attrs) <= {'class'}: continue
        if d.name == 'a' and set(d.attrs) <= {'href', 'rel', 'target'} and not d.get('class'): continue
        return False
    return True

def is_tekstveld(el):
    if el.name in NIET_INVULLEN: return False
    if not inline_ok(el): return False
    if heeft_tekst(el): return True
    # Geen losse tekst, wel precies één opgemaakt stuk, zoals <p><strong>Let op</strong></p>.
    kids = [c for c in el.children if isinstance(c, Tag)]
    return len(kids) == 1 and kids[0].name in ('strong', 'em', 'b', 'i', 'span') and el.get_text().strip() != ''

def naar_pt(el, t):
    """Inhoud van een element naar Portable Text (één alinea)."""
    markdefs, kinderen = [], []
    def loop(node, marks):
        for c in node.children:
            if isinstance(c, NavigableString):
                kinderen.append({'_type': 'span', 'text': str(c), 'marks': list(marks)})
            elif c.name == 'br':
                kinderen.append({'_type': 'span', 'text': '\n', 'marks': list(marks)})
            elif c.name in INLINE_MARK:
                loop(c, marks + [INLINE_MARK[c.name]])
            elif c.name == 'span':
                cl = c.get('class', [])
                extra = [SPAN_MARK[x] for x in cl if x in SPAN_MARK]
                if 'kbj-kombij' in cl: extra.append('merk')
                loop(c, marks + extra)
            elif c.name == 'a':
                k = t('l')
                md = {'_key': k, '_type': 'link', 'href': c.get('href', '')}
                if c.get('rel'): md['rel'] = ' '.join(c['rel']) if isinstance(c['rel'], list) else c['rel']
                if c.get('target'): md['target'] = c['target']
                markdefs.append(md)
                loop(c, marks + [k])
    loop(el, [])
    # Samenvoegen van aangrenzende stukken met dezelfde opmaak.
    samen = []
    for k in kinderen:
        if samen and samen[-1]['marks'] == k['marks']: samen[-1]['text'] += k['text']
        else: samen.append(k)
    for i, k in enumerate(samen): k['_key'] = f's{i}'
    return [{'_type': 'block', '_key': 'b0', 'style': 'normal', 'markDefs': markdefs, 'children': samen or [{'_type': 'span', '_key': 's0', 'text': '', 'marks': []}]}]

def label_voor(el):
    n = el.name
    cl = ' '.join(el.get('class', []))
    if n == 'h1': return 'Titel'
    if n in ('h2', 'h3', 'h4'): return 'Kop'
    if n == 'summary': return 'Vraag'
    if n == 'li': return 'Punt'
    if n == 'figcaption': return 'Bijschrift'
    if n == 'blockquote': return 'Citaat'
    if n in ('strong', 'b'): return 'Vette tekst'
    if 'intro' in cl: return 'Inleiding'
    if el.find_parent('details') and n == 'p': return 'Antwoord'
    if n == 'span': return 'Tekstje'
    return 'Tekst'

def platte_tekst(el):
    return ''.join('\n' if isinstance(c, Tag) and c.name == 'br' else (c.get_text() if isinstance(c, Tag) else str(c)) for c in el.children)

def groepen(el):
    """Rijen van minstens twee broers met dezelfde tag en klassen: die worden een lijst."""
    kids = [c for c in el.children if isinstance(c, Tag)]
    rijen, i = [], 0
    while i < len(kids):
        j = i
        sig = (kids[i].name, tuple(sorted(kids[i].get('class', []))))
        while j + 1 < len(kids) and (kids[j+1].name, tuple(sorted(kids[j+1].get('class', [])))) == sig: j += 1
        if j > i: rijen.append(kids[i:j+1])
        i = j + 1
    return rijen

def verwerk(el, t, velden):
    """Loopt door el, vervangt bewerkbare dingen door {{id}} en vult velden."""
    if not isinstance(el, Tag) or el.name in NIET_INVULLEN:
        return
    for rij in groepen(el):
        # Alleen een lijst als de items zelf iets bewerkbaars hebben.
        proef = []
        for item in rij:
            kopie = BeautifulSoup(str(item), 'html.parser').find(True)
            v = []; verwerk_item(kopie, Teller(), v); proef.append(v)
        if not all(proef): continue
        vid = t()
        tussen = ''
        nxt = rij[0].next_sibling
        if isinstance(nxt, NavigableString) and nxt.next_sibling is rij[1]: tussen = str(nxt)
        items = []
        for item in rij:
            it = Teller(); iv = []
            verwerk_item(item, it, iv)
            items.append({'_type': 'lijstitem', '_key': sleutel(vid, len(items), str(item)[:200]), 'sjabloon': str(item), 'velden': iv})
        # De rij vervangen door één plaatshouder.
        eerste = rij[0]
        for item in rij[1:]:
            vorige = item.previous_sibling
            if isinstance(vorige, NavigableString) and not vorige.strip(): vorige.extract()
            item.extract()
        eerste.replace_with(NavigableString('{{' + vid + '}}'))
        velden.append({'_type': 'lijstveld', '_key': vid, 'label': lijst_label(rij[0]), 'tussen': tussen, 'items': items})
    for c in list(el.children):
        if isinstance(c, Tag): verwerk_element(c, t, velden)

def lijst_label(item):
    if item.find('summary') or item.name == 'details': return 'Vragen'
    if item.name == 'li': return 'Punten'
    if item.name == 'figure' or item.find('img'): return "Foto's"
    return 'Onderdelen'

def verwerk_item(item, t, velden):
    verwerk_element(item, t, velden, wortel=True)

def verwerk_element(c, t, velden, wortel=False):
    if c.name in NIET_INVULLEN: return
    if c.name == 'img':
        vid = t()
        velden.append({'_type': 'fotoveld', '_key': vid, 'label': 'Foto', 'alt': c.get('alt', ''), 'origineel': str(c)})
        if wortel: raise ValueError('img als item')
        c.replace_with(NavigableString('{{' + vid + '}}'))
        return
    if c.name == 'a' and is_tekstveld(c) and not c.find(['strong','em','span','b','i','a']):
        vid = t()
        velden.append({'_type': 'knopveld', '_key': vid, 'label': 'Knop' if 'knop' in ' '.join(c.get('class', [])) or 'button' in ' '.join(c.get('class', [])) else 'Link', 'tekst': platte_tekst(c), 'link': c.get('href', '')})
        c.clear(); c.append(NavigableString('{{' + vid + '}}'))
        if c.has_attr('href'): c['href'] = '{{' + vid + '.link}}'
        return
    if c.name != 'a' and is_tekstveld(c):
        vid = t()
        velden.append({'_type': 'tekstveld', '_key': vid, 'label': label_voor(c), 'tekst': naar_pt(c, t)})
        c.clear(); c.append(NavigableString('{{' + vid + '}}'))
        return
    if c.name == 'a' and c.has_attr('href') and not c['href'].startswith(('tel:', 'mailto:')):
        vid = t()
        velden.append({'_type': 'linkveld', '_key': vid, 'label': 'Link', 'link': c['href']})
        c['href'] = '{{' + vid + '.link}}'
    verwerk(c, t, velden)

def sectienaam(sec):
    for k in sec.find_all(['h1', 'h2', 'h3']):
        tx = ' '.join(k.get_text().split())
        if tx: return tx[:80]
    cl = [x for x in sec.get('class', []) if x.startswith('kbj-') and x not in ('kbj-sectie', 'kbj-reveal')]
    return (cl[0][4:] if cl else sec.name).replace('-', ' ').capitalize()

def ontleed(main_html):
    s = BeautifulSoup(main_html, 'html.parser')
    main = s.find('main')
    pc = main.select_one('.wp-block-post-content') or main
    secties = [c for c in pc.children if isinstance(c, Tag)]
    tussen = ''
    if len(secties) > 1 and isinstance(secties[0].next_sibling, NavigableString): tussen = str(secties[0].next_sibling)
    blokken = []
    vacatures = []
    for ul in pc.select('ul.kbj-vacatures'):
        # De vacaturelijst komt uit de vacatures zelf; hier alleen de gegevens per kaart bewaren.
        for n, li in enumerate(ul.find_all('li', recursive=False)):
            a = li.a
            lab = {l['class'][1].split('--')[1]: l.get_text() for l in a.select('.kbj-vacatures__label')}
            vacatures.append({'pad': a['href'].strip('/'), 'titel': a.strong.get_text(), 'volgorde': n + 1,
                              'plaats': lab.get('plaats', ''), 'uren': lab.get('uren', ''), 'diensten': lab.get('diensten', ''),
                              'salaris': lab.get('salaris', ''), 'samenvatting': a.select_one('.kbj-vacatures__tekst').get_text()})
        ul.replace_with(NavigableString('{{vacatures}}'))
    for sec in secties:
        t = Teller(); v = []
        naam = sectienaam(sec)
        # De sectie zelf is het sjabloon; alles daarbinnen wordt veld.
        verwerk(sec, t, v)
        blokken.append({'_type': 'sectie', '_key': sleutel(naam, len(blokken)), 'naam': naam, 'sjabloon': str(sec), 'velden': v})
    # Omhulsel: main met één plaatshouder voor alle blokken.
    for sec in secties[1:]:
        vorige = sec.previous_sibling
        if isinstance(vorige, NavigableString) and not vorige.strip(): vorige.extract()
        sec.extract()
    secties[0].replace_with(NavigableString('{{blokken}}'))
    return {'omhulsel': str(main), 'tussen': tussen, 'blokken': blokken}, vacatures

if __name__ == '__main__':
    import sys
    for f in sorted(glob.glob('inhoud/paginas/*.json')):
        d = json.load(open(f))
        main = d.pop('main', None) or open('scripts/controle/' + f.split('/')[-1].replace('.json', '.html')).read()
        r, vac = ontleed(main)
        d.update(r)
        json.dump(d, open(f, 'w'), ensure_ascii=False, indent=1)
        for v in vac:
            g = 'inhoud/paginas/' + v['pad'].replace('/', '--') + '.json'
            dv = json.load(open(g)); dv['vacature'] = {k: x for k, x in v.items() if k != 'pad'}
            json.dump(dv, open(g, 'w'), ensure_ascii=False, indent=1)
        print(f, len(d['blokken']), 'blokken', len(vac) and f'{len(vac)} vacatures' or '')
