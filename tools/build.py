"""Builds the single-file game.

  python tools/build.py

Outputs:
  dist/index.html               standalone file (open it in any browser)
  app/src/main/assets/index.html   Android copy
"""
import glob
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

tpl = open(os.path.join(ROOT, 'src', 'template.html'), encoding='utf-8').read()
css = open(os.path.join(ROOT, 'src', 'style.css'), encoding='utf-8').read()
js = '\n'.join(open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(ROOT, 'src', 'js', '*.js'))))
js = js.replace('</script>', '<\\/script>')
html = tpl.replace('/*@@CSS@@*/', css).replace('/*@@JS@@*/', js)

for out in (os.path.join(ROOT, 'dist', 'index.html'), os.path.join(ROOT, 'app', 'src', 'main', 'assets', 'index.html')):
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, 'w', encoding='utf-8', newline='\n') as f:
        f.write(html)
    print('wrote', os.path.relpath(out, ROOT), len(html) // 1024, 'KB')

# dev-only balance page: dist/sim.html (SIM.range(1, 100, 6) in the console)
sim = '<!DOCTYPE html><meta charset="utf-8"><title>sim</title><script>' + ''.join(
    open(os.path.join(ROOT, 'src', 'js', f), encoding='utf-8').read() + '\n' for f in ('10_data.js', '20_logic.js')) + \
    open(os.path.join(ROOT, 'tools', 'sim.js'), encoding='utf-8').read() + '</script>'
with open(os.path.join(ROOT, 'dist', 'sim.html'), 'w', encoding='utf-8', newline='\n') as f:
    f.write(sim)
