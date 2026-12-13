"""Check sources and the generated offline bundle without opening local media."""
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parent
app = root / '镜寻Demo工程'
for directory in [root, app, root / '镜寻']:
    for source in directory.glob('*.py'):
        if not source.name.startswith('.'):
            compile(source.read_bytes(), str(source), 'exec')
subprocess.run([sys.executable, '-B', 'bundle.py', '--preview'], cwd=app, check=True)
page = (app / 'preview.html').read_text()
assert '2.0 本机版' in page and '/*ORGANIZE*/' not in page
script = page.split('<script>', 1)[1].rsplit('</script>', 1)[0]
subprocess.run(['node', '--check', '-'], input=script, text=True, check=True)
print('Source and offline build OK')
