"""Publish a per-user installation without copying local development data."""
import os,sys,shutil,subprocess,plistlib,time,json,socket,urllib.request
from pathlib import Path

src=Path(__file__).resolve().parent
home=Path.home()
label='local.jingxun.library'
dry='--isolated' in sys.argv
if dry:
 import tempfile
 dest=Path(tempfile.mkdtemp(prefix='jx-check-')).resolve()
 print(dest,flush=True)
 (dest/'isolated').touch()
else:
 dest=home/'Library/Application Support/Jingxun'
 dest.mkdir(parents=True,exist_ok=True)
target=dest/'镜寻Demo工程'
py=sys.executable
domain=f'gui/{os.getuid()}'
def run(*args,cwd=dest):
 subprocess.run(args,cwd=cwd,check=True)
def script(name,*args):
 run(py,'-E','-s','-B',name,*args,cwd=target)
def health():
 with urllib.request.urlopen('http://127.0.0.1:17864/health',timeout=5) as response:
  return json.load(response)
if not dry:
 with socket.socket() as s:
  if s.connect_ex(('127.0.0.1',17864))==0 and subprocess.run(['launchctl','print',domain+'/'+label],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL).returncode:
   raise SystemExit('端口 17864 已有服务。请保留原库，勿重复安装。')
for rel in ['Makefile','verify.py','镜寻/core.py','镜寻/search.py','镜寻/server.py','镜寻/requirements.txt','镜寻/logo.svg']:
 p=dest/rel;p.parent.mkdir(exist_ok=True);shutil.copyfile(src/rel,p)
for pattern in ('*.js','*.py','*.css','shell.html','vision.m','D05/probe.c','D07/events.c','D07.1/trash_one.m'):
 for p in (src/target.name).glob(pattern):
  if p.name.startswith('.'):continue
  out=dest/p.relative_to(src);out.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(p,out)
run('make','native')
pkg=dest/'镜寻/.packages'
flags=['--no-index','--find-links',os.environ['JX_WHEELS']] if dry and 'JX_WHEELS' in os.environ else []
run(py,'-m','pip','install','--disable-pip-version-check','--only-binary=:all:','--upgrade','--no-deps',*flags,'-r','镜寻/requirements.txt','--target',str(pkg))
if dry and (src/'镜寻/models').is_dir():
 for sub in ['镜寻/models','镜寻Demo工程/D06/models']:
  shutil.copytree(src/sub,dest/sub,ignore=shutil.ignore_patterns('._*','tmp*'))
script('models.py')
script('initialize.py')
if not dry:
 for name in ['口播伴奏','音乐素材']:(home/'Music'/name).mkdir(parents=True,exist_ok=True)
 script('music_index.py')
script('bundle.py','--publish')
run(py,'-E','-s','-B','-c','import demo_server as app; app.get()',cwd=target)
if dry:
 print('隔离安装检查通过',dest);sys.exit()
agent=home/'Library/LaunchAgents'/f'{label}.plist'
agent.parent.mkdir(exist_ok=True)
log=home/'Library/Logs/Jingxun.log'
log.parent.mkdir(exist_ok=True)
env={'PATH':os.environ['PATH']}
for key in ('JX_LL8_DIR','JX_OUTPUTS_ROOT','JX_DOWNLOADS_ROOT','JX_EXPORT_ROOT'):
 if os.environ.get(key):env[key]=os.environ[key]
cfg=dict(Label=label,RunAtLoad=True,KeepAlive=True,ThrottleInterval=15,EnvironmentVariables=env,
 ProgramArguments=[py,'-E','-s','-B',str(target/'demo_server.py')],WorkingDirectory=str(target),
 StandardErrorPath=str(log),Umask=63)
if agent.exists():subprocess.run(['launchctl','bootout',domain+'/'+label],check=False)
agent.write_bytes(plistlib.dumps(cfg))
run('launchctl','bootstrap',domain,str(agent))
for _ in range(90):
 try:
  if health().get('app')=='jxDemo':break
 except (OSError,ValueError):pass
 time.sleep(1)
else:raise SystemExit(f'启动失败，请查看 {log}')
shortcut=home/'Desktop/镜寻.webloc'
if not shortcut.exists():shortcut.write_bytes(plistlib.dumps(dict(URL='http://127.0.0.1:17864/')))
run('open','http://127.0.0.1:17864/')
