"""Rehace la lista de archivos que guarda sw.js para funcionar sin conexión.
Uso (desde la carpeta de la web): python3 fuentes/generar_sw.py
Después, sube a mano la VERSION de sw.js si no lo hace este script (lo hace: +1)."""
import os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ext = ('.html', '.css', '.js', '.png', '.jpg', '.ico', '.webmanifest')
fs = []
for d, _, files in os.walk(R):
    rel = os.path.relpath(d, R)
    if rel.startswith(('.git', 'fuentes')): continue
    for f in files:
        if f.endswith(ext) and f != 'sw.js' and f != 'og.jpg':
            fs.append(os.path.normpath(os.path.join(rel, f)).replace('\\', '/'))
fs.sort()
p = os.path.join(R, 'sw.js'); s = open(p, encoding='utf-8').read()
lista = "const BASICO = [\n  './',\n" + "".join(f"  '{f}',\n" for f in fs) + "];"
s = re.sub(r"const BASICO = \[.*?\];", lista, s, flags=re.S)
s = re.sub(r"navidad-v(\d+)", lambda m: f"navidad-v{int(m.group(1)) + 1}", s, count=1)
open(p, 'w', encoding='utf-8').write(s)
print(len(fs), 'archivos;', re.search(r"navidad-v\d+", s).group())
