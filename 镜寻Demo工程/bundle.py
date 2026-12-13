"""复用 D01 样本与需求快照，无需重读原视频或写入索引。"""
from pathlib import Path
import sys,os,json
D=Path(__file__).resolve().parent
os.chdir(D)
preview='--preview' in sys.argv
if preview:
 if '--publish' in sys.argv:raise SystemExit('预览数据不能发布到素材库')
 sample=dict(v=65,id=4003,t=0,file="example.mp4",dir="示例",drive="Media",title="离线预览 · 未载入本地库",origin="网络",dur=0,w=320,h=180,tags="",frames=[[4003,0]])
 data=dict(base=[sample],req=[],tests={},audio=[],waves={},songs=[],sings=[],images={4003:"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='180'%3E%3Crect width='320' height='180' fill='%23253042'/%3E%3C/svg%3E"})
else:
 snapshot=D/'private.json'
 if snapshot.exists():
  data=json.loads(snapshot.read_text())
 else:
  old=(D/'D03/基线/镜寻2.0-交互Demo.html').read_text()
  data=json.JSONDecoder().raw_decode(old.split('<script>const DATA=',1)[1])[0]
 data['audio']=json.loads(Path('audio.json').read_text())
 data['waves']=json.loads(Path('D04/waveforms.json').read_text())
 if len(data['base'])!=65 or len(data['req'])!=75:raise SystemExit('原库快照不完整，停止发布')
js=Path('demo.js').read_text().replace('/*ORGANIZE*/',Path('organize.js').read_text()+'\n'+Path('music.js').read_text()+'\n'+Path('videos.js').read_text()+'\n'+Path('content.js').read_text()+'\n'+Path('sync.js').read_text()+'\n'+Path('cleanup.js').read_text())
css=Path('demo.css').read_text()+Path('organize.css').read_text()+Path('music.css').read_text()+Path('videos.css').read_text()+Path('content.css').read_text()+Path('cleanup.css').read_text()
doc=Path('shell.html').read_text().replace('/*CSS*/',css).replace('/*JS*/',js).replace('/*DATA*/',json.dumps(data,ensure_ascii=False).replace('</','<\\/')).replace('LOGO_HERE',(D.parent/'镜寻/logo.svg').read_text())
target=D.parent/'镜寻2.0-交互Demo.html'
tmp=D/('preview.html' if preview else 'D07/preview.html')
tmp.parent.mkdir(exist_ok=True)
tmp.write_text(doc)
if '--publish' in sys.argv:os.replace(tmp,target)
