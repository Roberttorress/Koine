"""Arma Koine en out/site/: src/ (código) + ../sitio/datos (un archivo por territorio, de herramientas/paquetes.py).
    python3 build.py            # compactado si hay esbuild
    SIN_MIN=1 python3 build.py  # sin compactar, para depurar
"""
import glob, hashlib, json, os, shutil, subprocess
RAIZ = os.path.dirname(os.path.abspath(__file__)); SRC = RAIZ + '/src/'; PAQ = os.environ.get('PAQUETES', RAIZ + '/datos') + '/'; SITIO = os.environ.get('SITIO', RAIZ + '/out/site') + '/'
J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')); lee = lambda p: open(p, encoding='utf-8').read()


def minificar(t, tipo):
    if os.environ.get('SIN_MIN'): return t
    try:
        r = subprocess.run(['node', SRC + 'minificar.js', tipo], input=t.encode(), capture_output=True, timeout=120)
        if r.returncode == 0 and r.stdout: return r.stdout.decode()
    except Exception: pass
    print('  (sin compactar ' + tipo + ')'); return t


def escribe(n, t): open(SITIO + n, 'w', encoding='utf-8').write(t)


def icono():
    from PIL import Image, ImageDraw
    for sz in (180, 192, 512):
        n = 1024; im = Image.new('RGB', (n, n), '#1f2b36'); d = ImageDraw.Draw(im); w = 104; p = [(390, 262), (390, 762)]
        d.line(p, fill='white', width=w); d.line([(390, 560), (660, 262)], fill='white', width=w, joint='curve'); d.line([(478, 470), (668, 762)], fill='white', width=w)
        for x, y in p + [(660, 262), (668, 762)]: d.ellipse([x - w / 2, y - w / 2, x + w / 2, y + w / 2], fill='white')
        im.resize((sz, sz), Image.LANCZOS).save(SITIO + 'icon-%d.png' % sz)


def main():
    os.makedirs(SITIO + 'datos', exist_ok=True)
    js = minificar('\n'.join(lee(f) for f in sorted(glob.glob(SRC + 'js/*.js'))), 'js'); css = minificar('\n'.join(lee(f) for f in sorted(glob.glob(SRC + 'css/*.css'))), 'css')
    ini = lee(SRC + 'inicio.js').replace('__INDICE__', J(json.load(open(PAQ + 'indice.json')))); h = hashlib.md5((js + css + ini + lee(SRC + 'index.html') + lee(SRC + 'sw.js')).encode())
    for f in sorted(glob.glob(PAQ + '*.js')): h.update(open(f, 'rb').read()); shutil.copy(f, SITIO + 'datos/')
    build = h.hexdigest()[:8]
    escribe('app.js', js.replace('__BUILD__', build)); escribe('app.css', css); escribe('inicio.js', ini.replace('__BUILD__', build)); escribe('index.html', lee(SRC + 'index.html').replace('__BUILD__', build)); escribe('sw.js', lee(SRC + 'sw.js').replace('__BUILD__', build))
    escribe('manifest.webmanifest', J({'name': 'Koine', 'short_name': 'Koine', 'start_url': './', 'scope': './', 'display': 'standalone', 'orientation': 'any', 'background_color': '#1f2b36', 'theme_color': '#1f2b36', 'icons': [{'src': 'icon-192.png', 'sizes': '192x192', 'type': 'image/png'}, {'src': 'icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'any maskable'}]}))
    icono(); print('build', build, '· app.js', len(js.encode()) // 1024, 'KB · css', len(css.encode()) // 1024, 'KB')


if __name__ == '__main__': main()
