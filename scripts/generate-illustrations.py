"""Generates the site's SVG illustrations into public/images/.
All figures are illustrative (labelled as such) — no real market data."""
import math, random, os

OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'images')
os.makedirs(OUT, exist_ok=True)

NAVY, PANEL, PANEL2, BORDER = '#0a1f44', '#08183a', '#0f2a5a', '#1a3a70'
SEA, SEA_L, RED, WHITE, MUTED, SUBTLE = '#1b9c6b', '#34c38f', '#ef5d68', '#ffffff', '#a9b4c8', '#7d8aa3'
FONT = "font-family=\"Inter, 'Segoe UI', system-ui, -apple-system, sans-serif\""


def candles_data(n, seed, dip=True):
    random.seed(seed)
    price, out = 100.0, []
    for i in range(n):
        t = i / (n - 1)
        # down-then-recover drift ("buy the dip")
        drift = (-1.1 if t < 0.42 else 1.35) if dip else 0.6
        o = price
        c = o + drift + random.gauss(0, 1.7)
        h = max(o, c) + abs(random.gauss(0, 1.1))
        l = min(o, c) - abs(random.gauss(0, 1.1))
        v = 40 + abs(random.gauss(0, 18)) + (25 if 0.35 < t < 0.5 else 0)
        out.append((o, h, l, c, v))
        price = c
    return out


def sma(vals, n):
    return [None if i < n - 1 else sum(vals[i - n + 1:i + 1]) / n for i in range(len(vals))]


def draw_candles(data, x, y, w, h, vol_h=0, sma_n=(8,), support=False, body_w=None):
    """Returns svg string for candles inside the box."""
    lo = min(d[2] for d in data); hi = max(d[1] for d in data)
    pad = (hi - lo) * 0.08; lo -= pad; hi += pad
    ch = h - vol_h
    sy = lambda p: y + ch - (p - lo) / (hi - lo) * ch
    step = w / len(data)
    bw = body_w or step * 0.58
    s = []
    if support:
        sup = min(d[2] for d in data) + (hi - lo) * 0.06
        yy = sy(sup)
        s.append(f'<line x1="{x}" y1="{yy:.1f}" x2="{x+w}" y2="{yy:.1f}" stroke="{SEA_L}" stroke-width="1.2" stroke-dasharray="5 5" opacity=".7"/>')
        s.append(f'<text x="{x+6}" y="{yy-6:.1f}" fill="{SEA_L}" font-size="11" font-weight="600" {FONT}>Support</text>')
    vmax = max(d[4] for d in data)
    for i, (o, hh, l, c, v) in enumerate(data):
        cx = x + step * (i + 0.5)
        col = SEA_L if c >= o else RED
        s.append(f'<line x1="{cx:.1f}" y1="{sy(hh):.1f}" x2="{cx:.1f}" y2="{sy(l):.1f}" stroke="{col}" stroke-width="1.3"/>')
        top, bot = sy(max(o, c)), sy(min(o, c))
        s.append(f'<rect x="{cx-bw/2:.1f}" y="{top:.1f}" width="{bw:.1f}" height="{max(bot-top,1.5):.1f}" rx="1" fill="{col}"/>')
        if vol_h:
            vh = v / vmax * (vol_h - 6)
            s.append(f'<rect x="{cx-bw/2:.1f}" y="{y+h-vh:.1f}" width="{bw:.1f}" height="{vh:.1f}" fill="{col}" opacity=".28"/>')
    closes = [d[3] for d in data]
    colors = ['#f5c451', '#6aa8ff']
    for k, n in enumerate(sma_n):
        pts = [(x + step * (i + 0.5), sy(v)) for i, v in enumerate(sma(closes, n)) if v is not None]
        s.append(f'<polyline points="{" ".join(f"{a:.1f},{b:.1f}" for a, b in pts)}" fill="none" stroke="{colors[k]}" stroke-width="2" stroke-linejoin="round" opacity=".95"/>')
    return '\n'.join(s)


def tag(x, y, text, w=None):
    w = w or len(text) * 6.6 + 18
    return (f'<rect x="{x}" y="{y}" width="{w:.0f}" height="22" rx="11" fill="{SEA}" fill-opacity=".15" stroke="{SEA}" stroke-opacity=".45"/>'
            f'<text x="{x + w/2:.0f}" y="{y+15}" text-anchor="middle" fill="{SEA_L}" font-size="10.5" font-weight="700" letter-spacing=".6" {FONT}>{text}</text>')


def ring(cx, cy, r, pct, big, small, label):
    circ = 2 * math.pi * r
    return f'''<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{BORDER}" stroke-width="9"/>
<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{SEA_L}" stroke-width="9" stroke-linecap="round" stroke-dasharray="{circ*pct:.1f} {circ:.1f}" transform="rotate(-90 {cx} {cy})"/>
<text x="{cx}" y="{cy+6}" text-anchor="middle" fill="{WHITE}" font-size="20" font-weight="800" {FONT}>{big}<tspan font-size="10" fill="{MUTED}" font-weight="600">{small}</tspan></text>
<text x="{cx}" y="{cy+r+22}" text-anchor="middle" fill="{MUTED}" font-size="11" font-weight="600" {FONT}>{label}</text>'''


def write(name, w, h, body, title):
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img">
<title>{title}</title>
{body}
</svg>'''
    open(f'{OUT}/{name}', 'w').write(svg)
    print(name, len(svg) // 1024, 'KB')


# ───────────── Hero dashboard ─────────────
W, H = 640, 540
b = [f'<defs><linearGradient id="glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{SEA_L}" stop-opacity=".22"/><stop offset="1" stop-color="{SEA_L}" stop-opacity="0"/></linearGradient></defs>',
     f'<rect x="1" y="1" width="{W-2}" height="{H-2}" rx="20" fill="{NAVY}" stroke="{BORDER}" stroke-width="1.5"/>',
     f'<circle cx="28" cy="28" r="5" fill="{BORDER}"/><circle cx="46" cy="28" r="5" fill="{BORDER}"/><circle cx="64" cy="28" r="5" fill="{BORDER}"/>',
     tag(W - 186, 17, 'ILLUSTRATIVE EXAMPLE', 162),
     f'<line x1="0" y1="52" x2="{W}" y2="52" stroke="{BORDER}"/>',
     f'<text x="28" y="92" fill="{WHITE}" font-size="21" font-weight="800" {FONT}>Sample Industries Ltd</text>',
     f'<text x="28" y="116" fill="{MUTED}" font-size="13" {FONT}>Fundamental &amp; technical overview</text>',
     ring(W - 74, 98, 36, .78, '78', '/100', 'Fundamental score'),
     f'<rect x="24" y="158" width="{W-48}" height="226" rx="12" fill="{PANEL}" stroke="{BORDER}"/>',
     f'<text x="40" y="182" fill="{WHITE}" font-size="12.5" font-weight="700" {FONT}>Price chart · Daily</text>',
     f'<text x="{W-40}" y="182" text-anchor="end" fill="#f5c451" font-size="11.5" font-weight="600" {FONT}>── Moving average</text>',
     draw_candles(candles_data(42, 7), 40, 194, W - 80, 178, vol_h=40, support=True)]
tiles = [('Revenue growth', '+14%', True), ('Return on equity', '18%', True), ('Debt / equity', '0.3', True), ('P/E ratio', '22.5', None)]
tw = (W - 48 - 3 * 12) / 4
for i, (lab, val, good) in enumerate(tiles):
    tx = 24 + i * (tw + 12)
    b.append(f'<rect x="{tx:.1f}" y="400" width="{tw:.1f}" height="112" rx="12" fill="{PANEL}" stroke="{BORDER}"/>')
    b.append(f'<text x="{tx+14:.1f}" y="426" fill="{MUTED}" font-size="11.5" font-weight="600" {FONT}>{lab}</text>')
    b.append(f'<text x="{tx+14:.1f}" y="458" fill="{WHITE}" font-size="24" font-weight="800" {FONT}>{val}</text>')
    status = 'Healthy' if good else 'Fair value'
    col = SEA_L if good else '#f5c451'
    b.append(f'<circle cx="{tx+18:.1f}" cy="489" r="4" fill="{col}"/><text x="{tx+28:.1f}" y="493" fill="{col}" font-size="11" font-weight="600" {FONT}>{status}</text>')
write('hero-dashboard.svg', W, H, '\n'.join(b),
      'Example stock analysis report with a fundamental score, candlestick chart and key metrics (illustrative data)')

# ───────────── Fundamental preview ─────────────
W, H = 560, 300
b = [f'<rect width="{W}" height="{H}" fill="{PANEL}"/>',
     f'<text x="24" y="36" fill="{WHITE}" font-size="13" font-weight="700" {FONT}>Revenue &amp; net profit</text>',
     tag(W - 140, 20, 'ILLUSTRATIVE', 116)]
years = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25']
rev = [52, 61, 70, 79, 92]; prof = [7, 9, 11, 12.5, 15]
bx, by, bh = 32, 250, 180
for i, (y, r) in enumerate(zip(years, rev)):
    x = bx + i * 62
    hgt = r / 100 * bh
    b.append(f'<rect x="{x}" y="{by-hgt:.1f}" width="38" height="{hgt:.1f}" rx="5" fill="{SEA}" opacity="{.45 + i*.12:.2f}"/>')
    b.append(f'<text x="{x+19}" y="{by+20}" text-anchor="middle" fill="{SUBTLE}" font-size="11" {FONT}>{y}</text>')
pts = ' '.join(f'{bx + i*62 + 19},{by - p*7.5:.1f}' for i, p in enumerate(prof))
b.append(f'<polyline points="{pts}" fill="none" stroke="#f5c451" stroke-width="2.5" stroke-linejoin="round"/>')
for i, p in enumerate(prof):
    b.append(f'<circle cx="{bx + i*62 + 19}" cy="{by - p*7.5:.1f}" r="4" fill="{PANEL}" stroke="#f5c451" stroke-width="2"/>')
mx = 360
for j, (lab, pct, val) in enumerate([('ROE', .72, '18%'), ('Net margin', .55, '16%'), ('Debt / equity', .2, '0.3')]):
    yy = 92 + j * 58
    b.append(f'<text x="{mx}" y="{yy}" fill="{MUTED}" font-size="12" font-weight="600" {FONT}>{lab}</text>')
    b.append(f'<text x="{W-24}" y="{yy}" text-anchor="end" fill="{WHITE}" font-size="13" font-weight="700" {FONT}>{val}</text>')
    b.append(f'<rect x="{mx}" y="{yy+10}" width="{W-24-mx}" height="8" rx="4" fill="{BORDER}"/>')
    b.append(f'<rect x="{mx}" y="{yy+10}" width="{(W-24-mx)*pct:.0f}" height="8" rx="4" fill="{SEA_L}"/>')
write('fundamental-preview.svg', W, H, '\n'.join(b), 'Revenue and profit growth chart with ROE, margin and debt-to-equity bars (illustrative)')

# ───────────── Technical preview ─────────────
W, H = 560, 300
full = candles_data(50, 21)
data = full[16:]
b = [f'<rect width="{W}" height="{H}" fill="{PANEL}"/>',
     f'<text x="24" y="36" fill="{WHITE}" font-size="13" font-weight="700" {FONT}>Candlestick · Moving averages</text>',
     tag(W - 140, 20, 'ILLUSTRATIVE', 116),
     draw_candles(data, 24, 52, W - 48, 160, sma_n=(5, 12)),
     f'<line x1="24" y1="222" x2="{W-24}" y2="222" stroke="{BORDER}"/>',
     f'<text x="24" y="242" fill="{MUTED}" font-size="11" font-weight="700" {FONT}>RSI (14)</text>']
ry0, ry1 = 250, 288
b.append(f'<rect x="24" y="{ry0}" width="{W-48}" height="{ry1-ry0}" fill="{SEA}" opacity=".07"/>')
for lvl, lab in [(70, '70'), (30, '30')]:
    yy = ry1 - (lvl / 100) * (ry1 - ry0)
    b.append(f'<line x1="24" y1="{yy:.1f}" x2="{W-24}" y2="{yy:.1f}" stroke="{SUBTLE}" stroke-dasharray="3 4" opacity=".7"/>')
closes = [d[3] for d in full]
rsi = []
for i in range(16, len(closes)):
    ch = [closes[k] - closes[k-1] for k in range(max(1, i-13), i+1)] or [0]
    g = sum(c for c in ch if c > 0); l = -sum(c for c in ch if c < 0)
    rsi.append(50 if g + l == 0 else 100 * g / (g + l))
step = (W - 48) / len(rsi)
pts = ' '.join(f'{24 + step*(i+.5):.1f},{ry1 - v/100*(ry1-ry0):.1f}' for i, v in enumerate(rsi))
b.append(f'<polyline points="{pts}" fill="none" stroke="#b48cff" stroke-width="2" stroke-linejoin="round"/>')
write('technical-preview.svg', W, H, '\n'.join(b), 'Candlestick chart with moving averages and RSI indicator (illustrative)')

# ───────────── Classroom ─────────────
W, H = 600, 420
b = [f'<defs><clipPath id="c"><rect width="{W}" height="{H}" rx="20"/></clipPath></defs><g clip-path="url(#c)">',
     f'<rect width="{W}" height="{H}" fill="{PANEL}"/>',
     # back wall stripe
     f'<rect x="0" y="0" width="{W}" height="250" fill="{NAVY}"/>',
     # screen
     f'<rect x="150" y="40" width="300" height="170" rx="10" fill="{PANEL}" stroke="{BORDER}" stroke-width="3"/>',
     draw_candles(candles_data(22, 3), 166, 56, 268, 138, sma_n=(5,)),
     f'<rect x="290" y="210" width="20" height="18" fill="{BORDER}"/>',
     # instructor (right of screen)
     f'<circle cx="500" cy="122" r="20" fill="#f2c9a0"/>',
     f'<path d="M488 108 q12 -18 26 -4 q4 6 6 12 q-10 -10 -32 -8z" fill="#2b2b3a"/>',
     f'<path d="M466 250 v-72 q0 -32 34 -32 q34 0 34 32 v72z" fill="{SEA}"/>',
     f'<path d="M472 170 l-34 -22" stroke="{SEA}" stroke-width="14" stroke-linecap="round"/>',
     f'<circle cx="436" cy="147" r="7" fill="#f2c9a0"/>',
     # floor
     f'<rect x="0" y="250" width="{W}" height="{H-250}" fill="{PANEL}"/>']
skin = ['#f2c9a0', '#d9a47a', '#b97a55', '#e8b98f', '#8d5a3b', '#f0c39a', '#c58a62', '#e2ad80']
hair = ['#2b2b3a', '#4a3426', '#1d1d26', '#6b4a32', '#2b2b3a', '#8a6a4a', '#1d1d26', '#3d2b20']
shirt = ['#3a5a9a', '#6aa8ff', '#1b9c6b', '#7d8aa3', '#f5c451', '#ef5d68', '#34c38f', '#b48cff']
k = 0
for row, (y, sc, n) in enumerate([(300, .85, 5), (370, 1.0, 4)]):
    span = W - 120
    for i in range(n):
        x = 60 + span * (i + .5) / n + (25 if row == 1 else 0) - (0 if row == 1 else 0)
        r = 20 * sc
        b.append(f'<path d="M{x-38*sc:.1f} {y+44*sc:.1f} q0 -40 {38*sc:.1f} -40 q{38*sc:.1f} 0 {38*sc:.1f} 40z" fill="{shirt[k%8]}"/>')
        b.append(f'<circle cx="{x:.1f}" cy="{y-8*sc:.1f}" r="{r:.1f}" fill="{hair[k%8]}"/>')
        b.append(f'<path d="M{x-r:.1f} {y-4*sc:.1f} a{r:.1f} {r*0.9:.1f} 0 0 0 {2*r:.1f} 0" fill="{skin[k%8]}" opacity="0"/>')
        k += 1
    # desk
    b.append(f'<rect x="30" y="{y+40*sc:.1f}" width="{W-60}" height="{12*sc:.1f}" rx="4" fill="{BORDER}"/>')
b.append('</g>')
write('classroom.svg', W, H, '\n'.join(b), 'Illustration of an offline stock market class with an instructor explaining a chart')
