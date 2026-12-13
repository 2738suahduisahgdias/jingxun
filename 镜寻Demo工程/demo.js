'use strict'
const {base,images,req,tests,songs,sings}=DATA, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], live=location.protocol==='http:'&&location.port==='17864'
const icons={all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',star:'M12 3l3 6 6.6 1-4.8 4.5 1.2 6.4-6-3-6 3 1.2-6.4L2.4 10 9 9Z',web:'M21 12a9 9 0 11-18 0 9 9 0 1118 0M3 12h18M12 3Q4 12 12 21Q20 12 12 3',stack:'M3 7l9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4',basket:'M3 8h18l-2 12H5zM8 8l3-5M16 8l-3-5M10 12v4M14 12v4',disk:'M3 15l3-11h12l3 11v5H3zM3 14h18M16 17h1',script:'M5 3h10l4 4v14H5zM14 3v6h5M9 13h6M9 17h4',settings:'M3 6h4m4 0h10M3 18h10m4 0h4M3 12h11m4 0h3M7 6a2 2 0 104 0 2 2 0 10-4 0M14 12a2 2 0 104 0 2 2 0 10-4 0M13 18a2 2 0 104 0 2 2 0 10-4 0',plus:'M12 4v16M4 12h16',close:'M5 5l14 14M19 5L5 19',menu:'M3 5h18M3 12h18M3 19h18',search:'M17 10a7 7 0 11-14 0 7 7 0 1114 0M15 15l6 6',spark:'M10 4q1 9 8 9-7 1-8 9-1-8-8-9 7 0 8-9ZM19 2q.4 4 4 4-3.6.5-4 4-.5-3.5-4-4 3.5 0 4-4Z',list:'M4 5h1m4 0h11M4 12h1m4 0h11M4 19h1m4 0h11',play:'M7 4l13 8-13 8z',copy:'M9 8h11v13H9zM15 5V3H4v13h2',folder:'M3 6a2 2 0 012-2h5l2 3h7a2 2 0 012 2v9a2 2 0 01-2 2H5z',image:'M3 4h18v16H3zM3 17l6-6 4 4 3-3 5 5M15 8h.1',add:'M5 4h14v16l-7-4-7 4zM9 10h6M12 7v6',link:'M9 8l3-3a5 5 0 017 7l-3 3M8 9l-3 3a5 5 0 107 7l3-3M8 16l8-8',right:'M9 5l7 7-7 7',check:'M4 12l5 5L20 6',down:'M12 3v12M6 10l6 6 6-6M4 17v4h16v-4',time:'M21 12a9 9 0 11-18 0 9 9 0 1118 0M12 7v5l3 2',film:'M3 5h18v14H3zM7 5v14M17 5v14M3 10h4M17 10h4M3 14h4M17 14h4',expand:'M4 9V4h5M15 4h5v5M4 15v5h5M15 20h5v-5',note:'M4 4h16v13l-4 4H4zM8 9h8M8 13h5',people:'M16 20v-2a6 5 0 00-13 0v2M13 7a3.5 3.5 0 11-7 0 3.5 3.5 0 117 0M16 4q6 3 0 6M18 14q4 1 3 6'}
const icon=k=>k?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>':''
const esc=v=>String(v??'').replace(/[&<>"']/g,m=>'&#'+m.charCodeAt(0)+';'),btn=(name,act,ic='',cl='',tip='')=>'<button type="button" data-do="'+esc(act)+'" class="'+cl+'" title="'+esc(tip||name)+'" aria-label="'+esc(tip||name)+'">'+icon(ic)+esc(name)+'</button>',tag=(t,c='')=>'<span class="tag '+c+'">'+esc(t)+'</span>',opts=(l,v)=>l.map(t=>'<option '+(t===v?'selected':'')+'>'+esc(t)+'</option>').join('')
const tm=t=>[Math.floor(t/3600),Math.floor(t/60)%60,Math.floor(t)%60].slice(t>=3600?0:1).map(n=>String(n).padStart(2,'0')).join(':'),key=a=>a.v+'-'+a.id+(a.markId?'-'+a.markId:''), img=id=>images[id]||(live?'/thumb?id='+Number(id):''),media=(i,cl='')=>'<img class="'+cl+'" src="'+img(i)+'" loading="lazy" alt="">'
const storage='jingxun-demo-20261213-v2', init={stars:{},notes:[],links:[],flags:{},rights:{},projects:['旅行项目'],project:'旅行项目',cuts:[],used:[],queries:[],feedback:[],review:{},draft:'',locked:{},picks:{},avoid:{},archives:[],offline:[],labels:{},tasks:{},sort:'推荐顺序',log:[]}
let S=JSON.parse(JSON.stringify(init))
try{Object.assign(S,JSON.parse(localStorage.getItem(storage)||'{}'))}catch(e){}
let tab='all',layout='all',hits=[],query='',scope='全部来源',orient='全部画幅',duration='全部时长',permit='全部状态',page=18,sel=null,view='证据',range=[0,0],project=()=>S.cuts.filter(c=>c.project===S.project),pending=0,notice='',moreFilters=false,loop=false,proxy=false,chosen=null,dialog=$('#modal'),temp=[],focusId='',draftRows=[],statusTimer,activeReq='',rdFilter='',rdSearch='',flagFilter='',sort=S.sort,assetDir='',basketMode=false,aiError=false
const inventory=window.JXC||{notes:{},items:[],points:{},status:{}}
function fromCatalog([v,file,path,drive,size,dur,w,h,codec,proxy]){
 const id=500000+v,dir=path.split('/').pop()
 return {v,file,path,dir,drive,size,dur,w,h,codec,proxy,id,t:0,origin:'本机',title:file.replace(/\.[^.]+$/,''),tags:dir,frames:[[id,0],...(inventory.points[v]||[])]}
}
for(const row of inventory.items)base.push(fromCatalog(row))
const videoMap=new Map(base.map(a=>[a.v,a]))
const everyone=()=>[...temp,...base],find=v=>videoMap.get(+v)||temp.find(a=>a.v==v)||trackMap.get(Number(v)),offline=a=>S.offline.includes(a.drive),stamp=a=>a.file+' @ '+tm(a.t),occupied=a=>S.used.some(c=>c.v===a.v&&a.t>=c.a&&a.t<c.b)
$('#jumpMain').onclick=()=>{document.body.classList.remove('showmenu');$('main').focus()}
function flash(msg){const el=$('#hint');(dialog.open?dialog:document.body).append(el);el.hidden=false;el.textContent=msg;clearTimeout(statusTimer);statusTimer=setTimeout(()=>el.hidden=true,2700)}
function save(note=''){if(note)S.log.unshift([new Date().toLocaleString('zh-CN'),note]);S.log=S.log.slice(0,100);try{localStorage.setItem(storage,JSON.stringify(S))}catch(e){flash('本次未能持久化，请导出备份')}}
function close(){if($('#hint'))document.body.append($('#hint'));dialog.close();dialog.innerHTML=''}
function popup(title,body,wide=false){close();dialog.className=wide?'wide':'';dialog.innerHTML='<div class="dialogtop"><h2 id="modalTitle">'+esc(title)+'</h2>'+btn('','close','close','plain','关闭')+'</div><div class="dialogbody">'+body+'</div>';dialog.showModal()}
function field(label,h){return '<label class="field"><span>'+esc(label)+'</span>'+h+'</label>'}
function input(id,pl='',val='',ty='text'){return '<input autocomplete="off" name="'+id+'" '+(ty==='search'&&pl?'aria-label="'+esc(pl)+'" ':'')+'id="'+id+'" type="'+ty+'" placeholder="'+esc(pl)+'" value="'+esc(val)+'">'}
function block(title,sub,actions=''){return '<div class="row"><div><b>'+esc(title)+'</b><p>'+esc(sub)+'</p></div><div class="actions">'+actions+'</div></div>'}
const banner=(str)=>'<p class="alert">'+esc(str)+'</p>',blank=(s,extra='')=>'<div class="blank">'+esc(s)+'<br>'+extra+'</div>'
const views={cleanup:'视频清理',classify:'AI 分类',duplicates:'重复与版本',graph:'知识图谱',all:'全部素材',star:'收藏镜头',web:'网络收集',organize:'目录与标签',music:'音乐素材',stack:'专题与笔记',basket:'项目选片',script:'文案配画面',disk:'硬盘与任务',settings:'功能地图',note:'研发记录'}
function nav(){
 const n=(id,count='')=>'<button class="nav '+(tab===id?'on':'')+'" data-do="go:'+id+'">'+icon(id)+views[id]+'<small>'+count+'</small></button>'
 $('#links').innerHTML='<div class="navs">'+n('all',everyone().length)+n('graph')+(live?n('classify')+n('cleanup')+n('duplicates'):'')+n('star',Object.keys(S.stars).length)+n('web',S.links.length+1)+n('organize')+n('music',tracks.length)+n('stack',S.notes.length||'')+'<div class="group">创作</div>'+n('basket',project().length)+n('script')+(live?aiTree()+'<div class="group">常用目录</div>':'<div class="group">素材目录</div>')+['旅拍','旅拍补充','MusicExample'].map((s,i)=>'<button data-do="dir:'+i+'" class="nav folder '+(assetDir===s?'on':'')+'">'+icon('folder')+s+'</button>').join('')+'</div><div class="navfoot">'+n('disk')+n('settings','75')+n('note')+'<div class="state"><i></i>'+(live?'<button id="autoSync" data-do="aiRules">'+ingest.stateText()+'</button>':'离线快照')+' · 独立数据</div></div>'
 $('#head').innerHTML=btn('','menu','menu','mobile plain','展开导航')+(cursor?btn('返回','jxBack','','line jxBack'):'')+'<h1>'+esc(assetDir||views[tab])+'</h1><div class="actions">'+btn('存链接','link','link','line')+btn('添加素材','import','plus','primary')+'</div>'
}
function go(t){graphObserver?.disconnect();aiFolder=aiFilter='';localDrive='';orgResetFilters();pending++;tab=t;assetDir='';sel=null;query='';hits=[];notice='';scope='全部来源';orient='全部画幅';duration='全部时长';permit='全部状态';view='证据';page=18;moreFilters=false;document.body.classList.remove('showmenu');close();render();scrollTo(0,0);if(t==='disk'&&live)videoAction('vxProgress')}
function render(){nav();const main=$('main');main.className='';main.innerHTML='';if(['all','star'].includes(tab))library();else{main.innerHTML='<div class="inner" id="body"></div>';({cleanup,classify,duplicates,graph,music,organize,web,stack,basket,script,disk,settings,note})[tab]()}}
function frame(a,id,t,extra={}){
 // A fresh search may see a time point indexed after this tab opened.
 if(a.path&&id>=1000000&&!a.frames.some(x=>x[0]===id)){
  a.frames.push([id,t]);a.frames.sort((x,y)=>x[1]-y[1])
 }
 return {...a,id,t,...extra}
}
function getByKey(k){if(k.split("-")[2])return markedFrame(k);let [v,id]=k.split('-').map(Number),a=find(v);if(!a)return;let f=a.frames.find(x=>x[0]===id);let special={237:'街边小桌与食物',64:'摊主在铁板上制作小吃',2103:'男子用筷子吃饭',2116:'室内进食',377:'老街与店面',318:'街边建筑',243:'桥边行人'}
 return f?frame(a,id,f[1],{title:special[id]||(v===65?songs[id-4000]:a.title)}):a}
function rights(a){const u=S.rights[S.project+'|'+a.v];return u&&(!u.until||u.until>=new Date().toLocaleDateString('sv-SE'))?u.status:'待核实'}
function homeItems(){
 let items=query?hits:everyone()
 if(tab==='star')items=query?items.filter(a=>S.stars[key(a)]):Object.keys(S.stars).reverse().map(getByKey).filter(Boolean)
 items=items.filter(a=>(!assetDir||(assetDir==='MusicExample'?a.v===65:a.dir===assetDir))&&(scope==='全部来源'||scope===a.origin||scope==='网络'&&S.links.some(l=>l.bound===a.v))&&(orient==='全部画幅'||orient===(a.w>a.h?'横屏':'竖屏'))&&(duration==='全部时长'||(duration==='短于 1 分钟'?a.dur<60:a.dur>=60))&&(permit==='全部状态'||(permit==='已使用'?occupied(a):permit==='未记录使用'?!occupied(a):rights(a)===permit)))
 if(aiFolder||aiFilter)items=items.filter(aiResult).map(a=>aiFilter&&!query?aiEvidence(a):a)
 if(localDrive)items=items.filter(a=>a.drive===localDrive)
 if(Object.values(orgFilter).some(Boolean)){
 const pass=new Set(orgRows().filter(r=>r.a&&matches(r,orgFilter)).map(r=>r.a.v))
 items=items.filter(a=>pass.has(a.v))
 }
 if(sort==='时长优先')items=items.slice().sort((a,b)=>b.dur-a.dur)
 if(sort==='文件名')items=items.slice().sort((a,b)=>a.file.localeCompare(b.file))
 return items
}
function library(){
 const list=homeItems(),a=sel
 let chips=['晚上在贵阳街头吃东西的画面','铁板上做小吃','Billie Jean','戴眼镜的人吃饭']
 $('main').innerHTML='<div class="searchZone"><form id="finder">'+icon('spark')+'<input aria-label="查找镜头" id="q" name="q" autocomplete="off" maxlength="180" value="'+esc(query)+'" placeholder="描述一个画面、输入台词或文件名…" autocomplete="off">'+(query?btn('','clear','close','plain','清空搜索'):'')+btn('','image','image','plain','上传参考图，以图搜镜头')+'<button class="primary" type="submit">'+icon('search')+'搜索</button></form><div class="chips"><span>试试看</span>'+chips.map((s,i)=>btn(s,'suggest:'+i)).join('')+(S.queries.length?btn('保存的搜索','saved','time'):'')+'</div></div>'+
 '<div class="work '+(a?'selected':'')+'"><div class="results"><div class="tool"><b>'+(query?'镜头结果':'素材')+'</b><span>'+list.length+' '+(query?'个时间点':'项')+'</span><div class="actions">'+(query?btn('保存','keep','add','plain'):'')+btn('筛选','filter','settings',moreFilters?'soft':'plain')+'<select aria-label="排序" id="sort">'+opts(['推荐顺序','时长优先','文件名'],sort)+'</select><div class="pair">'+['all','list'].map(i=>btn('','layout:'+i,i,layout===i?'on':'',i==='all'?'网格':'列表')).join('')+'</div></div></div>'+
 driveBar()+ (moreFilters?'<div class="filters">'+[['origin',['全部来源','自摄','网络','本机','AI 生成','未知'],scope],['orient',['全部画幅','横屏','竖屏'],orient],['duration',['全部时长','短于 1 分钟','1 分钟以上'],duration],['permit',['全部状态','已确认可用','待核实','仅参考','受限','已使用','未记录使用'],permit]].map(([id,l,v])=>'<select aria-label="'+l[0]+'" id="'+id+'">'+opts(l,v)+'</select>').join('')+orgFilters()+btn('清除','unfilter','','plain')+'</div>':'')+
 musicResults()+orgResults()+ (notice?'<div class="notice">'+esc(notice)+(query.includes('晚上')?btn('放宽夜晚','relax','','text'):'')+'</div>':'')+
 '<div class="grid '+layout+'">'+(list.length?list.slice(0,page).map(card).join(''):blank(query?'当前条件无可显示结果，试试其他描述或放宽筛选。':'还没有符合条件的素材。',btn('查看全部素材','go:all','','line')))+'</div>'+(page<list.length?'<div class="center">'+btn('显示更多 · 还有 '+(list.length-page)+' 项','more','','line')+'</div>':'')+'</div>'+(a?'<section id="inspect"></section>':'')+'</div>'
 $('#finder').onsubmit=e=>{e.preventDefault();checkpoint();lookup($('#q').value)}
 if(a)inspect()
}
function card(a){
 let k=key(a),st=S.stars[k],isWeb=a.v===65,pc=a.h>a.w
 return '<article class="tile '+(key(sel||{})===k?'picked':'')+'"><button class="shot '+(pc?'portrait':'')+'" data-do="open:'+k+'" aria-label="'+esc(a.title)+'">'+(a.audio?icon('time'):media(a.id))+'<span class="time">'+icon('play')+tm(a.t)+'</span><span class="dur">'+tm(a.dur)+'</span>'+(offline(a)?'<span class="offline">离线</span>':'')+'</button>'+btn('','star:'+k,'star','heart '+(st?'gold':''),st?'取消收藏':'收藏镜头')+'<button class="desc" data-do="open:'+k+'"><b>'+esc(a.title)+'</b><small>'+esc(a.origin)+'<i></i>'+esc(isWeb?'MusicExample':a.file.replace(/DJI_\d+_/,'DJI ').replace('_D.MP4',''))+'<i></i>'+esc(a.h>a.w?'竖屏':a.dir)+'</small>'+(a.why?'<span class="why">'+esc(a.why)+'</span>':'')+'</button>'+(layout==='all'?aiBits(a,true):'')+'</article>'
}
function localSearch(q){
 const s=q.toLowerCase(),out=[]
 const add=(v,id,t,why,title)=>{const a=find(v);if(a)out.push(frame(a,id,t,{why,title:title||a.title}))}
 if(/街头|街边|路边|街道|夜晚|晚上/.test(q)){
 add(58,237,24,'可见路边食物 · 白天，进食动作待核实','街边小桌与食物')
 add(63,64,144,'摊主在制作食物 · 未确认夜晚','铁板上的小吃')
 add(24,2103,129,'可见进食 · 室内，非街头')
 }
 if(/铁板|煎蛋|做饭|小吃|摊位/.test(q)){add(63,64,144,'画面 · 铁板与锅铲','摊主在铁板上制作食物');add(64,3,6,'画面 · 食物特写')}
 if(/吃饭|筷子|戴眼镜/.test(q))add(24,2103,129,'画面 · 戴眼镜的男子持筷进食')
 for(const [j,song] of songs.entries())if((song+' '+sings[j]+' 街访 歌曲 前奏').toLowerCase().includes(s)){
 const a=find(65);add(65,...a.frames[j],'歌单笔记 · '+sings[j],song)}
 for(const a of everyone())if([a.title,a.tags,a.file,a.dir,S.labels[a.v],a.url].join(' ').toLowerCase().includes(s))out.push({...a,why:'标题、文件或标签'})
 for(const m of S.notes)if(m.text.toLowerCase().includes(s)&&getByKey(m.key))out.push({...getByKey(m.key),why:'个人笔记'})
 return [...descriptionHits(s),...orgHits(q),...out,...aiHits(s)]
}
async function lookup(q){
 q=q.trim();const token=++pending;sel=null;query=q;page=18;hits=[];notice=''
 if(!q){library();return}
 let local=localSearch(q);hits=unique(local);notice=live?'正在本地分析画面…':'离线索引与样例匹配 · 启动 Demo 服务可使用本地图文模型'
 library()
 if(live)try{
 const r=await (await fetch('/search?q='+encodeURIComponent(q))).json();if(token!==pending)return
 let remote=r.items.filter(x=>videoMap.has(x.vid)).map(x=>frame(find(x.vid),x.id,x.t,{title:x.labels.join(' · ')||find(x.vid).title,why:'相似画面 · 请回看确认'}))
 if(local.some(x=>x.v===65)&&/billie|米兰|歌曲|前奏|michael/i.test(q))remote=[]
 hits=unique([...local,...remote]);notice='本地模型与样例资料 · 按相关度展示候选，需回看确认。'
 }catch{notice='模型暂不可用，已保留关键词和样例匹配。'}
 if(token!==pending)return
 if(/晚上|夜晚/.test(q))notice='没有确认同时符合全部条件的片段。以下是相近镜头，贵阳来自目录线索。'
 if(sel){
  const old=$('#inspect')
  if(old){
   const marker=$('.notice')
   if(marker)marker.innerHTML=esc(notice)+(query.includes('晚上')?btn('放宽夜晚','relax','','text'):'')
   const list=homeItems();$('.grid').innerHTML=list.slice(0,page).map(card).join('')
   $('.tool>span').textContent=list.length+' 个时间点'
   if(page<list.length&&!$('[data-do="more"]'))$('.grid').insertAdjacentHTML('afterend','<div class="center">'+btn('显示更多','more','','line')+'</div>')
  }
  return
 }
 library()
}
function unique(list){const seen=new Set();return list.filter(a=>{if(seen.has(key(a)))return false;seen.add(key(a));return true})}
function openAsset(a,start,end,play=false){
 if(!a)return flash('此记录需重新关联本地文件')
 if(trackMap.has(a.v))return musicOpen(a.v,start??0,end??null)
 if(!['all','star'].includes(tab))go('all');close();sel=a;range=[start??a.t,end??a.markEnd??Math.min(a.t+4,a.dur)];view='证据';proxy=!!a.proxy&&aiProxy.has(a.v);loop=false;render()
 if(live&&!a.local&&!a.still&&!a.audio){
  const el=document.createElement('video');el.preload='metadata';el.playsInline=true;el.hidden=true
  el.src=playURL(a,false);$('#stage').append(el)
 }
 if(innerWidth<=900)scrollTo(0,0)
 if(play)startVideo()
}
function inspect(){
 const a=sel,root=$('#inspect'),k=key(a),f=a.frames.filter(x=>live||images[x[0]]),idx=Math.max(0,f.findIndex(x=>x[0]===a.id)),strip=f.slice(Math.max(0,idx-4),idx+5)
 root.innerHTML='<div class="inspectHead"><b>'+esc(a.title)+'</b>'+btn('','back','close','plain','关闭详情')+'</div><div class="stage" id="stage">'+(a.audio?icon('time'):media(a.id))+(a.still?'':btn('','play','play','big','从选中时间播放'))+'<span>'+tm(a.t)+' / '+tm(a.dur)+'</span></div><div class="mediaTools">'+btn('相似镜头','sim:'+a.id,'image','plain')+(a.proxy?btn(proxy?'切换原片':'切换代理','proxy','film','plain'):'')+btn('复制定位','copy','copy','plain')+(!a.local?btn('说明','vxEdit:'+a.v,'note','plain','个人说明'):'')+'</div>'+
 locateButtons(a)+'<div class="timeline">'+strip.map(([id,t])=>'<button class="'+(id===a.id?'now':'')+'" data-do="jump:'+id+'">'+media(id)+'<span>'+tm(t)+'</span></button>').join('')+'</div>'+
 (a.still?'':'<div class="trim"><div class="track"><div id="band"></div></div><div class="row"><div>'+btn('I','in','','key','设入点')+'<input id="tin" aria-label="入点秒数" type="number" min="0" step=".01" value="'+range[0]+'"></div>→<div>'+btn('O','out','','key','设出点')+'<input id="tout" aria-label="出点秒数" type="number" min=".01" step=".01" value="'+range[1]+'"></div><small id="span"></small>'+btn('循环','loop','','plain')+'</div></div>')+
 '<div class="insert">'+btn('加入选片 · '+S.project,'addcut','plus','primary')+btn('','star:'+k,'star','line '+(S.stars[k]?'gold':''),'收藏此帧')+'</div><div class="tabs">'+(a.local?['证据','来源','笔记','分析']:['证据','标签','来源','笔记','分析']).map(t=>btn(t,'detail:'+t,'',view===t?'on':'')).join('')+'</div><div id="detail"></div>'
 drawRange();detail()
 const active=$('.timeline .now');if(active)active.parentNode.scrollLeft=active.offsetLeft-active.parentNode.offsetLeft-active.parentNode.clientWidth/2+41
}
function drawRange(){
 if(!$('#tin'))return
 range=[$('#tin').valueAsNumber,$('#tout').valueAsNumber];let [a,b]=range
 const valid=a>=0&&a<b&&b<=sel.dur
 $('#span').textContent=valid?(b-a).toFixed(2)+' 秒':'超界'
 $('#band').style.cssText=valid?'left:'+100*a/sel.dur+'%;width:'+Math.max(1,100*(b-a)/sel.dur)+'%':'width:0'
}
function detail(){
 const a=sel,t=$('#detail'),notes=S.notes.filter(m=>m.v===a.v)
 if(view==='标签')return orgDetail(a,t)
 if(view==='证据'){
 let proof=a.id===237?'可见街边小桌和食物，画面为白天。不能从这一帧确定人物正在吃东西。':a.id===64?'锅铲与铁板上的食物清晰可见。制作与进食是两种动作。':a.id===2103?'室内，男子持筷进食。与街头条件冲突。':a.why||'代表帧 · '+a.title
 t.innerHTML=aiBits(a)+descriptionBlock(a)+(a.v===65?'<p class="quiet">以下时间和歌曲来自配套歌单，文字识别为演示标注。</p>'+songs.map((s,j)=>block(tm(a.frames[j][1])+'　'+s,sings[j]+' · 笔记评分 '+[8.5,10,9,10,8][j],btn('定位','jump:'+(4000+j),'','text'))).join(''):block(tm(a.t)+'　画面依据',proof)+block('位置线索',(a.path||a.dir)+' · 目录名称无法独立确认拍摄地点'))+block('人工补充',S.labels[a.v]||'可补充或纠正画面标签',btn('编辑','label','','text'))
 }else if(view==='来源')t.innerHTML=block(a.origin+' · '+a.drive,(a.path?a.path+'/':'')+a.file)+block('当前项目使用状态',rights(a),btn('核对依据','right','','text'))+(a.url?block('原网页 · '+a.author,a.url,btn('复制','urlcopy','','text')):'')+S.links.filter(l=>l.bound==a.v).map(l=>block(l.title,l.url)).join('')+block('使用记录',S.used.filter(c=>c.v===a.v).map(c=>c.project+' '+tm(c.a)).join('、')||'未记录使用')
 else if(view==='笔记')t.innerHTML=field('给第 '+a.t+' 秒添加备注','<textarea id="memo" placeholder="写下用途或需要核实的细节"></textarea>')+btn('保存备注','memo','note','line')+notes.map(m=>block(tm(m.t),m.text,btn('定位','open:'+m.key,'','text'))).join('')
 else t.innerHTML=block('文件信息',a.w+' × '+a.h+' · '+a.frames.length+' 个定位点')+block('分析工作台','分镜、画面文字、说话人、技术质量与人物归组',btn('分镜','lab:C01','','line'))+'<div class="jumpbox">'+['C02','C04','C05','C13','C14','C15','C16','C17'].map(id=>btn(req.find(x=>x[0]===id)[2],'lab:'+id,'','line')).join('')+'</div>'+block('使用边界','本页不改原片。模型扩展与分析任务为演示状态。')
}
function playURL(a,compat){
 return a.local||(compat?'/compat?id='+a.v+'&t='+range[0]:'/media?id='+a.v+'&proxy='+Number(proxy))
}
function startVideo(compat=false,fallback=false,resume=null){
 const a=sel,st=$('#stage')
 if(offline(a))return flash('模拟离线中，请在硬盘与任务页重连')
 if(!a.local&&!live){return popup('在本机播放',banner('双击同级的「启动镜寻Demo.command」后，从本机服务访问完整播放和 AI 搜索。离线文件可浏览原帧、选片及导出。')+btn('返回','close','','primary'))}
 const seekTo=resume??range[0],url=compat&&resume!==null?'/compat?id='+a.v+'&t='+seekTo:playURL(a,compat),pre=st.querySelector('video[hidden]')
 const reuse=pre&&pre.getAttribute('src')===url&&!pre.error
 const v=reuse?pre:document.createElement(a.audio?'audio':'video')
 v.hidden=false;v.controls=true;v.playsInline=true
 if(reuse){for(const e of [...st.children])if(e!==v)e.remove()}else st.replaceChildren(v)
 const toggle=$('[data-do="proxy"]')
 if(toggle)toggle.lastChild.textContent=proxy?'切换原片':'切换代理'
 const play=()=>{if(sel!==a||!v.isConnected)return;if(!compat)v.currentTime=seekTo;if(resume!==null)return;v.play().catch(()=>{})}
 v.onloadedmetadata=play
 v.dataset.offset=compat?seekTo:0;v.ontimeupdate=()=>{if(loop&&v.currentTime+Number(v.dataset.offset)>=range[1])v.currentTime=compat?0:range[0]}
 v.onerror=()=>{if(sel!==a||!v.isConnected)return
 if(a.proxy&&!fallback&&!compat){proxy=!proxy;flash(proxy?'已切换相机代理':'代理不可用，正在打开原片');startVideo(false,true,resume)}else if(a.path&&!compat){flash('尝试本机兼容播放');startVideo(true,false,resume)}else{flash('视频不可用，请检查原盘与编码');inspect()}}
 if(reuse){if(v.readyState>=1)play()}else v.src=url
}
const stepTitle=(t,s,buttons='')=>'<div class="sectionhead"><div><h2>'+esc(t)+'</h2><p>'+esc(s)+'</p></div><div class="actions">'+buttons+'</div></div>'
const draw=h=>$('#body').innerHTML=h
function web(){
 draw(stepTitle('链接收件箱','先留网址与采集线索，再关联已有本地版本。',btn('目录与标签','go:organize','folder','line')+btn('采集扩展','lab:A03','web','line')+btn('批量收藏','link','plus','primary'))+
 '<div class="feature">'+media(4003)+'<div><small>抖音　 /　 MusicExample</small><h2>你最喜欢哪首歌的前奏？</h2><p>已关联本地视频与歌单 · 5 个时间点 · '+rights(find(65))+'</p><div class="actions">'+btn('整理素材','oxEdit:v65','folder','line')+btn('看街访','open:65-4003','play','primary')+btn('查看来源','origin:65','','line')+'</div></div></div>'+
 S.links.map((l,i)=>block(l.title,l.url+' · '+(l.author||'作者未知')+' · '+(l.bound?'已关联 '+find(l.bound)?.title:'仅书签')+' · '+(l.memo||''),btn('整理','oxEdit:'+l.oid,'folder','line')+btn('编辑','editlink:'+i,'','line')+btn('绑定版本','bind:'+i,'link','line')+(l.bound?btn('查看','origin:'+l.bound,'right','plain'):''))).join('')+
 '<h3>收集工具</h3>'+block('本地文件与网络版本','在浏览器内选择文件，仅用于本次会话。',btn('选择文件','file','plus','line'))+block('管理网络来源','演示采集规则、失效修复、生成信息与共同收集。',btn('查看方案','lab:A10','','line')))
}
function stack(){
 draw(stepTitle('专题与笔记','手工确认、查询条件与已选区间分别保存。',btn('专题关系','lab:D02','stack','line')+btn('导出笔记','notesout','down','line'))+
 '<h3>收藏的搜索</h3>'+(S.queries.map((s,j)=>block(s.q,[s.scope,s.orient,s.duration,s.permit].join(' / '),btn('重查','again:'+j,'search','line')+btn('移除','unquery:'+j,'','plain'))).join('')||blank('在搜索结果里点击“保存”，就能重用当前条件。',btn('试试街头搜索','demoquery','','line')))+
 '<h3>片段笔记</h3>'+S.notes.map((m,i)=>block(m.text,(find(m.v)?.title||m.v)+' · '+tm(m.t),btn('定位','open:'+m.key,'time','line')+btn('移除','undonote:'+i,'','plain'))).join('')+
 block('街访歌单 · 五个前奏','来自本地配套笔记，歌词、曲名和评分应分开核对。',btn('查看','open:65-4003','','line'))+
 '<h3>项目使用记录</h3>'+(S.used.map(c=>block(c.project+' · '+c.title,tm(c.a)+' — '+tm(c.b),btn('回看',trackMap.has(c.v)?'oxRecall:'+c.uid:'open:'+c.key,'','line'))).join('')||blank('在项目中确认使用后，这里才会记录。')))
}
function newCut(a,x,y){return {project:S.project,key:key(a),title:a.title,file:a.file,drive:a.drive,v:a.v,a:x,b:y,uid:Date.now()+Math.random()}}
function addCut(a,x,y){
 if(a.local)return flash('临时预览未持久化，请用库中样例选片')
 if(!(x>=0&&y>x&&y<=a.dur))return flash('请检查入点和出点的秒数')
 if(project().some(c=>c.v===a.v&&c.a===x&&c.b===y))return flash('这个区间已加入选片')
 S.cuts.push(newCut(a,x,y));save('加入选片 '+a.title);nav();flash('已加入「'+S.project+'」 · '+tm(x)+' — '+tm(y))
}
function eligible(c){let a=find(c.v);return !offline(a)&&rights(a)==='已确认可用'&&c.a>=0&&c.b<=a.dur&&c.b>c.a}
const projectSwitch=()=>'<select aria-label="选片项目" id="project">'+opts(S.projects,S.project)+'</select>'+btn('新项目','project','plus','line')
function basket(){
 let cuts=project(),ok=cuts.filter(eligible)
 draw(stepTitle(S.project,cuts.length+' 段 · 共 '+cuts.reduce((n,c)=>n+c.b-c.a,0).toFixed(2)+' 秒 · '+ok.length+' 段已确认可用',projectSwitch())+
 '<div class="projectbar">'+btn('继续找镜头','go:all','search','line')+btn('研究清单','export:all','down','line')+btn('可用清单','export:ok','down','primary')+btn('剪辑交接','lab:E09','film','line')+'</div>'+
 (cuts.length?'<div class="reel">'+cuts.map((c,i)=>'<button data-do="recut:'+i+'">'+(trackMap.has(c.v)?icon('music'):media(c.key.split('-')[1]))+'<span>'+esc((c.b-c.a).toFixed(1))+'s</span></button>').join('')+'</div>'+cuts.map((c,i)=>'<div class="cut"><button class="mini" data-do="recut:'+i+'">'+(trackMap.has(c.v)?icon('music'):media(c.key.split('-')[1]))+'</button><div><h3>'+esc(c.title)+'</h3><p>'+tm(c.a)+' — '+tm(c.b)+'　'+esc(c.file)+'</p>'+tag(offline(find(c.v))?'离线':rights(find(c.v)),eligible(c)?'good':'')+'</div><div class="actions">'+(i?btn('上移','up:'+i,'','plain'):'')+btn('核对依据','cright:'+i,'','line')+btn('确认已用','used:'+i,'','line')+btn('','uncut:'+i,'close','plain','移出项目')+'</div></div>').join(''):blank('还没有片段。可从素材详情标出入点和出点，或先载入示例。',btn('加入三段示例','sample','','primary')))+banner('可用清单仅包含本项目中已人工确认且未模拟离线的有效区间。仅导出 CSV，不复制或渲染原片。')+block('项目版本','保存当前清单快照，后续调整不影响快照。',btn('记录版本','archive','','line'))+S.archives.filter(a=>a.project===S.project).map((a,i)=>block(a.time,a.items.length+' 段',btn('查看','archiveview:'+i,'','text'))).join(''))
}
function recommend(){
 const lines=S.draft.split(/\n/);draftRows=lines.map((s,i)=>{
 const query=s.trim()
 if(!query||/^[（(].*[)）]$/.test(query))return []
 let choices=[]
 const choose=(exp,keys)=>{if(exp.test(query))choices.push(...keys)}
 choose(/街道|路边|街头|贵阳|城市|烟火气/,['58-237','63-31','62-100'])
 choose(/铁板|摊|做饭|小吃|美食/,['63-64','64-3','58-237'])
 choose(/进食|吃饭|吃东西|筷子/,['24-2103','24-2116'])
 choose(/街访|歌|音乐|前奏|Billie/i,['65-4003','65-4001'])
 choose(/展馆|博物馆|服饰|民族/,['57-851','36-1546','56-1119'])
 if(/夜晚|晚上|指定企业|阿胶/.test(query))choices=[]
 return [...new Set(choices)].filter(k=>getByKey(k)&&(!S.noWeb||!k.startsWith('65-'))&&!(S.avoid[i]||[]).includes(k)).slice(0,3)
 })
}
function script(){
 recommend()
 draw(stepTitle('按原稿选片','本页使用样例词和人工示例映射。保留原文，逐行预览，不执行生成。',btn('制作检查','lab:E13','check','line')+btn('Codex 调用','lab:E10','spark','line'))+
 '<div class="script"><div><h3>原稿</h3><textarea aria-label="原稿" id="draft" placeholder="粘贴原稿，每行一段。独立括号行只作导演说明。">'+esc(S.draft)+'</textarea><label class="check"><input type="checkbox" id="noweb" '+(S.noWeb?'checked':'')+'>只用自摄</label><div class="actions">'+btn('填入示例','example','','line')+btn('匹配镜头','match','spark','primary')+'</div><p class="quiet">尚未关联实际配音。片段时长为选片建议。锁定后保留该段，修改原文会要求确认。</p></div><div><h3>逐段建议</h3>'+
 (!S.draft?blank('填入示例，查看匹配、锁定与缺镜头的处理。'):draftRows.map((list,i)=>{
 const line=S.draft.split('\n')[i];if(!line.trim())return ''
 let k=S.locked[i]||list.includes(S.picks[i])&&S.picks[i]||list[0],a=k&&getByKey(k)
 return '<section class="para"><b>'+esc(line)+'</b>'+(a?'<div class="proposal">'+media(a.id)+'<div><strong>'+esc(a.title)+'</strong><p>'+tm(a.t)+' · '+esc(a.origin)+' · '+rights(a)+'</p></div></div><div class="actions">'+btn(S.locked[i]?'解锁':'锁定','lock:'+i,'','line')+(!S.locked[i]?btn('换一个','next:'+i,'','plain')+btn('排除','exclude:'+i,'','plain'):'')+btn('加入选片','pick:'+i,'plus','soft')+'</div>':banner(/^[（(]/.test(line.trim())?'导演说明 · 不进入口播':'待补镜头 · 暂无可靠片段，保留原句'))+'</section>'
 }).join(''))+'</div></div>')
}
function disk(){
 draw(localDashboard()+stepTitle('原型演练 · 存储与索引','原始快照含 64 条相机原片、3,230 帧，另关联一条网络样本。',btn('本地设置','lab:F01','settings','line')+btn('任务队列','lab:B03','time','primary'))+
 ['Archive','Media'].map(d=>{const files=base.filter(a=>a.drive===d),off=S.offline.includes(d)
 return '<section class="drive">'+icon('disk')+'<div><h3>'+d+'　'+tag(off?'模拟离线':'快照已载入',off?'':'good')+'</h3><p>'+files.length+' 条 · '+files.reduce((n,a)=>n+a.frames.length,0)+' 个定位点</p></div>'+btn(off?'模拟重连':'模拟断盘','disk:'+d,'','line')+'</section>'}).join('')+
 banner('只改变 Demo 的可用状态。原型不挂载、断开、搬移或删除真实文件。离线仍能查看已缓存的画面。')+
 block('重新连接与目录映射','核对卷、文件和版本后再关联。',btn('演练重连','lab:B04','','line'))+block('版本和副本','完全相同文件与相似内容分开检查。',btn('查看对比','lab:B09','','line'))+block('缓存、预算、备份与恢复','仅导出演示数据。',btn('备份 Demo','backup','down','line')+btn('恢复','restore','','line')+btn('空间预算','lab:F02','','line'))+
 block('网络存储与共享','演示只读 NAS 接入、多人冲突处理。',btn('查看','lab:B13','','line')))
}
function download(name,data,type='text/plain'){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([data],{type}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function exportList(ok){
 let cuts=project().filter(c=>!ok||eligible(c));if(!cuts.length)return flash('暂无符合条件的区间，请先核对项目使用依据')
 let grid=[['项目','文件','入点秒','出点秒','来源','网址','状态','范围与依据'],...cuts.map(c=>[S.project,c.file,c.a,c.b,find(c.v).origin,find(c.v).url||S.links.find(l=>l.bound==c.v)?.url||'',offline(find(c.v))?'模拟离线':rights(find(c.v)),S.rights[S.project+'|'+c.v]?.basis||''])]
 download(S.project+(ok?'-可用':'-研究')+'.csv','\ufeff'+grid.map(r=>r.map(s=>'"'+String(s).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n'),'text/csv;charset=utf-8')
 save('导出清单 '+cuts.length+' 段');flash('已导出 '+cuts.length+' 段，未标记为已用')
}
const entry={A01:'import',A02:'link',A05:'go:web',A06:'link',A07:'origin:65',A08:'origin:65',A09:'link',A12:'file',B01:'go:disk',B02:'go:disk',B05:'open:63-64',B06:'go:disk',B10:'go:disk',B11:'filters',B12:'go:disk',B14:'go:basket',C01:'open:63-64',C03:'demoquery',C05:'open:65-4003',C06:'open:65-4003',C07:'demoquery',C08:'demoquery',C09:'open:58-237',C10:'demoquery',C11:'open:63-64',C12:'sim:64',C18:'open:63-64',C19:'go:script',D01:'writenote',D03:'open:58-237',D04:'go:stack',D05:'go:stack',D06:'go:stack',D07:'go:stack',D08:'go:basket',D09:'go:basket',D10:'go:web',E01:'go:script',E02:'go:script',E03:'go:script',E05:'go:script',E06:'open:63-64',E07:'go:basket',E11:'go:script',E12:'go:basket',F03:'go:note',F04:'go:disk',F05:'go:disk'}
const demos={
A01:['目录导入预检','旅拍 · 43 条','只读当前层','包含子目录','排除剪辑工程'],
A03:['浏览器扩展 · 当前标签页','MusicExample / 抖音 / 00:56','保存页面','连同当前时间','仅保留链接'],
A04:['下载文件夹','MusicExample.mp4 · 正在写入','等待稳定','接收入库','关联同名说明'],
A05:['版本绑定','原网址 ↔ 原始文件 ↔ 裁切副本','关联原件','短版待校准','解除关联'],
A07:['来源卡','作者、发布日期与采集时间各自保存','网络收集','自己拍摄','AI 生成','未知'],
A09:['重复链接','同一作品 · 00:20 和 00:56','共用来源，保留两处','分开保存'],
A10:['网页巡检','网页访问异常时保留索引、作者和笔记','未检查','临时超时','登录受限','补充新链接'],
A11:['生成素材档案','演示素材 A · 提示词、生成工具与参考帧','版本一','版本二','选为主版本'],
A13:['共同收集','两人同时修改同一条备注','保留两个版本','采用个人版','采用共享版'],
B01:['内容身份','同名 DJI_0064 · 两个不同指纹','确认相同内容','标记同名异片','保留旧引用'],
B03:['分析任务队列','画面 64 条已建库 · 语音任务为演示','排队','暂停','断点继续','重试失败项'],
B04:['目录重连','Archive / 旅拍 → 新卷 / 备份','待比对','内容一致，关联路径','不同内容，保留两版'],
B07:['离线缓存','仅预览缓存，不保存新原片','仅缩略图','收藏片段','项目内代理'],
B08:['完全相同副本','样例校验和相同，2 个磁盘位置','折叠展示','展开全部位置'],
B09:['相似版本对比','两个相近的铁板镜头，保留各自的时间轴。','作为相似组','拆成独立镜头','左侧优先','右侧优先'],
B13:['网络存储','演示只读路径 /Volumes/NAS/素材','未连接','只读挂载','断网，保留缓存','冲突待解决'],
C01:['动作与切点','入点 02:24 · 出点 02:28','候选片段','向前延长 1 秒','按动作拆段'],
C02:['补帧方式','0064 · 02:21 至 02:30','每 3 秒','仅局部逐秒','全片逐秒'],
C04:['对白转写','街访问句示意 · 你最喜欢哪首歌的前奏？','本地排队','低置信待复核','手动纠正','重新转写'],
C05:['屏幕文字定位','MusicExample · 00:56 · Billie Jean','查看字卡','查看字幕','查看笔记'],
C07:['多条件匹配','夜间 / 贵阳 / 街头 / 吃东西','全部必须','夜间可选','仅看自摄'],
C08:['同段验证','0059 · 00:24 / 白天 / 街边 / 食物','缺少动作证据','排除白天','人工复核'],
C09:['地点与时间','目录贵阳为线索，文件名时间非 GPS','仅线索','手工确认','撤销确认'],
C13:['镜头语言','候选标签根据连续画面判断','固定近景','手持跟拍','摇移','无法确认'],
C14:['说话轮次','采访音轨示意 · 不推断真实姓名','主持人','路人 A','环境声','多人重叠'],
C15:['质量复查','问题区间不影响其他可用时段','保留原排序','标记抖动','标记虚焦','人工保留'],
C16:['人物归组','匿名示例组 · 不运行人脸模型','关闭','本地分组','合并两组','拆分','清空特征'],
C17:['时间关系','同一视频内独立事件的先后关系','第一次','第二次','之前','最后一次'],
C19:['创作联想','“城市烟火气”可以联想到的镜头','路边小吃','人群与招牌','街头行人'],
D02:['别名库','贵阳 / 筑城 / 林城','建议关联','人工确认','分离同名'],
D03:['手工纠正','街边小桌 · 第 24 秒','未核实','白天','驳回进食标签','撤销修正'],
D05:['专题资料','街访选题 · 歌单与原始出处','资料摘录','待核实观点','项目引用'],
E03:['实拍或示意','指定企业缺少真实车间画面','实拍缺口','另列通用示意','请求补拍'],
E04:['声音与画面节奏','原稿尚未关联指定音色的完整录音','候选估时','按配音停顿切分','每镜不超过 2 秒'],
E08:['区间导出设置','只预演设置，不创建视频','精确转码','按关键帧截取','检查首尾'],
E09:['剪辑交接','演示导出前检查，未接入真实编辑器','剪映','Premiere Pro','Final Cut Pro','DaVinci Resolve'],
E10:['Codex 工具权限','查询贵阳街头 → 返回时间段 → 提交选片草案','只读检索','允许草案','拒绝外部发送'],
E13:['制作前检查','按已有制作约定逐步确认，演示不执行渲染','核对成稿','完整配音待确认','十秒样片待确认','仅返修样片'],
F01:['数据边界','外部服务和出站请求需单独授权','断网可用','仅本机','拒绝上传'],
F02:['任务资源预算','以每小时约 1,200 个三秒采样点估算','播放优先','索引优先','空间不足暂停'],
F04:['旧库迁移演练','64 条原片 · 3,230 个定位点','一致性备份','映射旧链接','比对收藏','回到原库'],
F05:['故障恢复','单独处理一个失败文件','源盘离线','格式不支持','等待模型','仅重试失败项'],
F06:['库容量策略','真实性能触发扩容，暂不迁移数据库','单机 SQLite','按磁盘拆分','按项目拆分']}
const mode=id=>req.find(r=>r[0]===id)[7]==='删除'?'替代路径':demos[id]?'场景模拟':'交互入口'
function settings(){
 draw(stepTitle('功能地图','按方案追踪全部 75 条需求。点击任一行进入操作或情景演练。',btn('研发记录','go:note','note','line'))+
 '<div class="mapfilters">'+input('rf','输入功能或编号',rdSearch)+'<select aria-label="模块" id="group">'+opts(['全部模块',...new Set(req.map(x=>x[1]))],rdFilter)+'</select><select aria-label="阶段" id="phase">'+opts(['全部阶段','准备','首版','增强','条件触发','删除'],flagFilter)+'</select>'+btn('重置','resetfilter','','plain')+'</div><div id="map"></div>');map()
}
function map(){
 let rows=req.filter(r=>(!rdFilter||rdFilter===r[1])&&(!flagFilter||flagFilter===r[7])&&r.join(' ').toLowerCase().includes(rdSearch.toLowerCase()))
 $('#map').innerHTML='<p class="quiet">'+rows.length+' / 75 项　·　模拟设置仅保存在此浏览器</p>'+rows.map(r=>'<button class="maprow" data-do="lab:'+r[0]+'"><code>'+r[0]+'</code><div><b>'+esc(r[2])+'</b><p>'+esc(r[3])+'</p></div><small>'+r[7]+'</small>'+tag(mode(r[0]),mode(r[0])==='交互入口'?'good':'')+icon('right')+'</button>').join('')
}
function lab(id){
 const r=req.find(x=>x[0]===id),demo=demos[id],act=entry[id];activeReq=id
 popup(id+' · '+r[2],'<div class="actions">'+tag(r[1])+tag(r[7]+' · '+r[6])+tag(mode(id),'good')+'</div><p>'+esc(r[3])+'</p>'+
 (demo?'<section class="sim"><small>情景模拟　·　仅改变原型状态</small><h3>'+esc(demo[0])+'</h3><p>'+esc(demo[1])+'</p>'+(id==='B09'?'<div class="compare">'+media(64)+media(3)+'</div>':'')+visual(id,S.tasks[id])+
 '<div class="actions">'+demo.slice(2).map((s,i)=>btn(s,'simstate:'+i,'',S.tasks[id]===i?'primary':'line')).join('')+'</div><p class="simresult">当前模拟状态　'+esc(demo[2+(S.tasks[id]??0)])+'</p></section>':'')+
 block('操作边界',r[4])+block('验收要求',r[5])+block('产品取舍',r[9])+'<div class="actions">'+(act?btn(r[7]==='删除'?'体验替代路径':'打开功能',act,'right','primary'):'')+btn('记录反馈','feedback:'+id,'note','line')+btn('下一项','lab:'+req[(req.indexOf(r)+1)%75][0],'right','plain')+'</div>')
}
function note(){
 draw(stepTitle('研发记录','镜寻 2.0 / D05 · 交互原型　　产品验收与演示验收分开记录。',btn('新增反馈','feedback:整体','plus','line')+btn('导出记录','outlog','down','primary'))+
 block('2026.12.13　D07　自动入库与视频清理','硬盘接入、新增视频和文件夹变化自动检测，按时间对比历史版本。',btn('视频清理','go:cleanup','cleanup','line')+btn('入库规则','aiRules','folder','line'))+
 block('2026.12.13　D06　内容图谱与入库规则','人物归组、场景和事件、自动目录、标签核对、代理预览和重复文件对比。',btn('打开图谱','go:graph','graph','line')+btn('入库规则','aiRules','folder','line'))+
 block('2026.12.13　D05　本机视频与知识图谱','硬盘编目、个人说明、跨目录关系与五模块实测。',btn('打开图谱','go:graph','graph','line')+btn('完成度','vxReport','list','line'))+
 block('2026.12.13　D04　音乐与音效选段','本地曲库与音效分类、波形试听、最近试听和选段加入项目。',btn('试听','go:music','music','line'))+
 block('2026.12.13　D03　目录与标签','虚拟目录、批量标签、同义词、智能筛选与时间段标注。分类建议为本地规则演示。',btn('体验整理','go:organize','folder','line'))+
 block('2026.12.13　D02　登录后后台常驻','本机登录项在所需硬盘就绪后启动演示服务。')+
 block('2026.12.13　D01　完整功能原型','已映射 75 条需求，包含 6 条替代路径。使用独立样本快照，不改变正式库。',btn('功能地图','go:settings','right','line'))+
 block('2026.12.13　产品拆解与审查','52 条推荐路径，17 条条件触发，6 条删除。首轮目标是找到并保存一段能复用的素材。')+
 '<h3>本机评审反馈</h3>'+(S.feedback.map((f,i)=>block(f.id+' · '+f.kind,f.text+' · '+f.time,btn(f.done?'重新打开':'标记已处理','resolve:'+i,'','line'))).join('')||blank('在这里或功能地图里记录反馈，导出 Markdown 后可留档。'))+
 '<h3>正式验收计划</h3><p class="quiet">以下为人工评审标记，默认待验收。Demo 不能证明正式系统通过。</p>'+tests.map(t=>block(t[0]+'　'+t[2],t[3]+'　预期 '+t[4],btn(S.review[t[0]]||'待验收','review:'+t[0],'','line'))).join('')+
 '<h3>最近操作</h3>'+S.log.slice(0,12).map(l=>block(l[0],l[1])).join(''))
}
function linkForm(i=-1){
 let l=S.links[i]||{}
 popup(i<0?'收藏网络链接':'编辑网络来源',field('网页地址'+(i<0?'，每行一条':''),'<textarea id="urls" placeholder="https://…">'+esc(l.url)+'</textarea>')+
 field('标题',input('lt','默认使用站点名称',l.title))+field('作者',input('la','可留空',l.author))+field('时间点或采集备注',input('lm','例如 00:56 的街访镜头',l.memo))+
 orgLinkFields(i)+banner('保存书签，不请求网页或下载视频。同一原始链接会保留不同时间备注。')+btn('保存链接','savelink:'+i,'check','primary'))
}
function rightsForm(a){
 chosen=a;const old=S.rights[S.project+'|'+a.v]||{}
 popup('核对来源与使用范围',block(S.project,a.file)+field('当前项目使用状态','<select id="rr">'+opts(['待核实','仅参考','已确认可用','受限'],old.status)+'</select>')+field('适用平台、授权凭据或确认备注','<textarea id="basis">'+esc(old.basis)+'</textarea>')+field('有效期至，可留空',input('until','',old.until,'date'))+banner('这里只记录你的判断，切换项目后需独立确认。')+btn('保存','saveright','','primary'))
}
async function similar(id,file){
 if(!live&&!id)return flash('上传图片检索需要启动镜寻 Demo 本机服务')
 go('all');query='相似画面';notice='正在检索…';library();const seq=++pending
 try{
 if(!live)throw Error()
 const res=await fetch('/similar?id='+id,file?{method:'POST',body:file}:{})
 if(!res.ok)throw Error()
 const r=await res.json();if(seq!==pending)return
 hits=r.items.filter(x=>videoMap.has(x.vid)).map(x=>frame(find(x.vid),x.id,x.t,{title:find(x.vid).file,why:'以图搜镜头 · 本地模型'}));notice='已在已分析的本地画面内检索，参考图不保存。'
 }catch{if(seq!==pending)return;hits=id?[getByKey('63-64'),find(64)]:[];notice=id?'示例对比 · 两处铁板镜头，未运行相似模型':'图片检索未完成，请使用 8 MB 内的参考图。'}
 library()
}
const trail=[]
let cursor=0,restoring=false
function rememberView(){
 const video=$('#stage video:not([hidden])')
 return {tab,layout,hits,query,scope,orient,duration,permit,page,sel,view,range:[...range],proxy,notice,moreFilters,sort,assetDir,
  aiFolder,aiFilter,aiKind,aiQuery,aiPage,localDrive,orgFilter:{...orgFilter},vxPick,vxMode,vxSearch,vxFilter,vxLocal,vxOffset,vxSimilar,
  dirs:[...dirOpen],y:scrollY,left:$('#links .navs')?.scrollTop,rail:$('#vxRail')?.scrollTop,
  play:video?video.currentTime+Number(video.dataset.offset||0):null,clean:tab==='cleanup'?cleanReview.capture():null}
}
function checkpoint(){
 if(restoring)return
 trail[cursor]=rememberView()
 trail.length=++cursor
 history.pushState({jx:cursor},'')
 if(!$('.jxBack'))$('#head h1')?.insertAdjacentHTML('beforebegin',btn('返回','jxBack','','line jxBack'))
}
function previous(){
 if(cursor)return history.back()
 if(sel){sel=null;render()}
}
function restoreView(s){
 restoring=true
 try{
  graphObserver?.disconnect();pending++;vxRequest++;close()
  document.body.classList.remove('showmenu')
  ;({tab,layout,hits,query,scope,orient,duration,permit,page,sel,view,proxy,notice,moreFilters,sort,assetDir,
   aiFolder,aiFilter,aiKind,aiQuery,aiPage,localDrive,vxPick,vxMode,vxSearch,vxFilter,vxLocal,vxOffset,vxSimilar}=s)
  range=[...s.range];orgFilter={...s.orgFilter}
  hits=hits.filter(a=>find(a.v));if(sel&&!find(sel.v))sel=null
  dirOpen.clear();s.dirs.forEach(k=>dirOpen.add(k))
  if(s.clean)cleanReview.restore(s.clean)
  render()
  if(sel&&s.play!=null)startVideo(false,false,s.play)
  if($('#vxRail'))$('#vxRail').scrollTop=s.rail||0
  $('#links .navs').scrollTop=s.left||0
  scrollTo(0,s.y)
 }finally{restoring=false}
}
history.scrollRestoration='manual'
history.replaceState({jx:0},'')
addEventListener('popstate',e=>{
 const n=e.state?.jx
 if(!Number.isInteger(n)||!trail[n])return
 trail[cursor]=rememberView();cursor=n;restoreView(trail[n])
})
function locateButtons(a){
 if(!live||!a||a.local||!videoMap.has(a.v))return ''
 return '<div class="jxLocate">'+btn('定位素材目录','jxFolder:'+a.v,'folder','text')+btn('在访达中显示','jxReveal:'+a.v,'','text')+'</div>'
}
async function locateSource(cmd,v){
 const a=find(v)
 if(!a)return flash('这条素材已不在库中')
 if(cmd==='jxReveal'){
  try{await postLocal('/reveal',{v});flash('已在访达中显示原片')}catch(e){flash(e.data?.error||'无法打开访达，请检查原盘')}
  return
 }
 const abs=parentOf(a),parts=abs.split('/').filter(Boolean)
 const folder='/'+[a.drive,...(abs.startsWith('/Volumes/')?parts.slice(2):parts)].join('/')
 const node=dirLookup.get(folder)
 if(!node?.ids.has(v))return flash('未找到原始目录')
 checkpoint()
 go('all');aiFolder=folder
 for(let p=node.parent;p?.path;p=p.parent)dirOpen.add(p.path)
 const list=homeItems(),index=list.findIndex(x=>x.v===v)
 page=Math.max(18,index+1);render()
 const tile=$('.shot[data-do="open:'+key(a)+'"]')?.closest('.tile')
 if(tile){tile.classList.add('jxLocated');tile.scrollIntoView({block:'center'})}
 $('#aiTree .on')?.scrollIntoView({block:'nearest'})
}

function handle(action){
 const op=action.split(':')[0]
 if(op==='jxBack')return previous()
 if(op==='jxReveal'||op==='jxFolder')return locateSource(op,+action.split(':')[1])
 if(['go','dir','open','origin','recut','sim','vxOpen','vxFocus','vxGlobal','vxSimilar','vxDrive','aiShow','aiMap','aiSeek','aiClear','again','clear','unfilter','relax','suggest','demoquery','saved'].includes(op))checkpoint()
 if(op==='aiDir'&&!dirOpen.has(decodeURIComponent(action.slice(6))))checkpoint()

 if(action.startsWith('clean'))return cleanAction(action)
 if(action.startsWith('ai'))return aiAction(action)
 if(action.startsWith('vx'))return videoAction(action)
 if(action.startsWith('ox'))return orgAction(action)
 let [cmd,x]=action.split(':'),i=Number(x),c=project()[i],a=sel
 if(dialog.open&&!['close','simstate','feedback','lab'].includes(cmd))dialog.close()
 switch(cmd){
 case 'go':return go(x)
 case 'menu':return document.body.classList.toggle('showmenu')
 case 'dir':go('all');assetDir=['旅拍','旅拍补充','MusicExample'][i];return render()
 case 'layout':layout=x;return library()
 case 'filter':moreFilters=!moreFilters;return library()
 case 'unfilter':aiFilter=aiFolder='';localDrive='';orgResetFilters();scope='全部来源';orient='全部画幅';duration='全部时长';permit='全部状态';return library()
 case 'clear':return lookup('')
 case 'relax':return lookup(query.replace(/晚上|夜晚/g,''))
 case 'more':page+=18;return library()
 case 'keep':S.queries.push({aiFolder,aiFilter,drive:localDrive,org:{...orgFilter},q:query,scope,orient,duration,permit});save('保存搜索 '+query);flash('已存入专题与笔记');return
 case 'saved':return go('stack')
 case 'again':{let s=S.queries[i];go('all');aiFolder=s.aiFolder||'';aiFilter=s.aiFilter||'';localDrive=s.drive||'';orgFilter={...s.org};scope=s.scope;duration=s.duration;orient=s.orient;permit=s.permit;moreFilters=true;return lookup(s.q)}
 case 'unquery':S.queries.splice(i,1);save();return stack()
 case 'open':return openAsset(hits.find(h=>key(h)===x)||getByKey(x))
 case 'origin':openAsset(find(i));view='来源';return inspect()
 case 'back':return previous()
 case 'star':{let item=getByKey(x);if(!item||item.local)return flash('临时预览仅供本次查看')
 if(S.stars[x])delete S.stars[x];else S.stars[x]=true;save('切换收藏 '+stamp(item));nav()
 if(tab==='star'&&!S.stars[x]){sel=null;library()}else $$('[data-do="star:'+x+'"]').forEach(b=>{b.classList.toggle('gold',!!S.stars[x]);b.title=S.stars[x]?'取消收藏':'收藏此帧'})
 return flash(S.stars[x]?'已收藏 '+tm(item.t):'已取消收藏')}
 case 'detail':view=x;$$('.tabs button').forEach(b=>b.classList.toggle('on',b.textContent===x));return detail()
 case 'play':return startVideo()
 case 'proxy':{const current=$('#stage video:not([hidden])');const keep=range[0]
 if(current)range[0]=current.currentTime+Number(current.dataset.offset||0)
 proxy=!proxy;flash(proxy?'相机代理':'原片');startVideo();range[0]=keep;return}
 case 'jump':{let f=a.frames.find(z=>z[0]===i);sel=getByKey(a.v+'-'+i);range=[f[1],Math.min(a.dur,f[1]+4)];inspect();if(live&&!offline(a))startVideo();return}
 case 'in':case 'out':{let v=$('#stage video:not([hidden]), #stage audio');$(cmd==='in'?'#tin':'#tout').value=(v?v.currentTime+Number(v.dataset.offset||0):a.t).toFixed(2);return drawRange()}
 case 'loop':loop=!loop;$('[data-do="loop"]').classList.toggle('soft',loop);if(loop)startVideo();return
 case 'addcut':return addCut(a,...range)
 case 'urlcopy':case 'copy':{const text=cmd==='copy'?(a.path||a.drive+' / '+a.dir)+' / '+a.file+'  '+range.join(' – ')+' 秒':a.url;return navigator.clipboard.writeText(text).then(()=>flash('已复制定位信息')).catch(()=>popup('定位信息',esc(text)))}
 case 'right':return rightsForm(a)
 case 'cright':return rightsForm(find(c.v))
 case 'saveright':{
 const status=$('#rr').value,basis=$('#basis').value.trim(),until=$('#until').value
 if(status==='已确认可用'&&!basis){dialog.showModal();return flash('请补充确认依据')}
 S.rights[S.project+'|'+chosen.v]={status,basis,until};audioCache=null;save('更新使用范围 '+chosen.file);close();return render()}
 case 'memo':{const text=$('#memo').value.trim();if(!text)return flash('请输入备注');S.notes.unshift({key:key(a),t:a.t,v:a.v,text});save('保存笔记');nav();return detail()}
 case 'undonote':S.notes.splice(i,1);save();nav();return stack()
 case 'label':return popup('更正素材标签',block(a.title,'补充词可在搜索框查询，留空撤销。')+field('人工标签',input('lbl','例如 贵阳 小吃',S.labels[a.v]))+btn('保存','savelabel','','primary'))
 case 'savelabel':S.labels[a.v]=$('#lbl').value.trim();save('更新标签');close();return detail()
 case 'image':return $('#image').click()
 case 'sim':return similar(i)
 case 'filters':go('all');moreFilters=true;return library()
 case 'writenote':openAsset(find(64));view='笔记';return inspect()
 case 'demoquery':go('all');return lookup('晚上在贵阳街头吃东西的画面')
 case 'project':return popup('新建选片项目',field('项目名称',input('pn','例如 贵阳街头'))+btn('建立项目','makeproject','','primary'))
 case 'makeproject':{let name=$('#pn').value.trim().slice(0,30);if(!name||S.projects.includes(name)){dialog.showModal();return flash('请填写不同的项目名')}S.projects.push(name);S.project=name;save('建立项目 '+name);close();return render()}
 case 'sample':for(let k of ['58-237','63-64','65-4003']){let it=getByKey(k);addCut(it,it.t,it.t+4)}return render()
 case 'recut':return openAsset(getByKey(c.key),c.a,c.b)
 case 'uncut':S.cuts.splice(S.cuts.indexOf(c),1);save('移出 '+c.title);return render()
 case 'up':{let ix=S.cuts.indexOf(c),iy=S.cuts.indexOf(project()[i-1]);[S.cuts[ix],S.cuts[iy]]=[S.cuts[iy],S.cuts[ix]];save();return basket()}
 case 'used':if(!eligible(c))return flash('请先核对依据与在线状态');if(!S.used.some(u=>u.uid===c.uid))S.used.push({...c});audioCache=null;save('确认已用 '+c.title);flash('已写入专题使用记录');return
 case 'export':return exportList(x==='ok')
 case 'archive':if(!project().length)return flash('请先选片');S.archives.push({time:new Date().toLocaleString('zh-CN'),project:S.project,items:project().map(c=>({...c}))});save('保存版本');return basket()
 case 'archiveview':return popup('选片版本',S.archives.filter(a=>a.project===S.project)[i].items.map(j=>block(j.title,j.file+' · '+tm(j.a)+' — '+tm(j.b))).join(''))
 case 'import':return popup('添加素材',(live?block('自动入库','接入本地硬盘或加入视频后，自动更新目录、AI 标签和图谱。',btn('入库规则与同步','aiRules','folder','primary')):'')+block('临时预览','视频、图片和音频在当前浏览器会话内读取。',btn('选择文件','file','plus','line'))+block('添加目录','演练新增目录、排除范围和入库检查。',btn('预检','lab:A01','folder','line'))+block('网络来源','保存网址并绑定现有样本。',btn('存链接','link','link','line')))
 case 'file':return $('#files').click()
 case 'link':return linkForm()
 case 'editlink':return linkForm(i)
 case 'savelink':{
 let urls=$('#urls').value.trim().split(/\n/).map(t=>t.trim())
 if(!urls.every(u=>{try{return /^https?:$/.test(new URL(u).protocol)}catch{return false}})){dialog.showModal();return flash('请每行填写一个完整的 HTTP 或 HTTPS 网址')}
 for(const url of urls){
 let info={url,title:$('#lt').value.trim()||new URL(url).hostname,author:$('#la').value,memo:$('#lm').value}
 if(i>=0){S.links[i]={...S.links[i],...info};orgLinkSave(S.links[i]);break}
 let old=S.links.find(l=>l.url===url)
 if(old)old.memo=[old.memo,info.memo].filter(Boolean).join(' / ');else S.links.unshift(info)
 orgLinkSave(old||info)
 }
 save('保存网络来源');return go('web')}
 case 'bind':return popup('关联已有版本',field('选择样本','<select id="bv"><option value="">仅书签</option>'+base.map(b=>'<option value="'+b.v+'" '+(S.links[i].bound===b.v?'selected':'')+'>'+esc(b.file)+'</option>').join('')+'</select>')+banner('关联属于演示记录。剪辑版的网页时间码需要单独校准，不自动继承。')+btn('保存关联','savebind:'+i,'link','primary'))
 case 'savebind':S.links[i].bound=Number($('#bv').value);save('更新关联');close();return web()
 case 'example':if($('#draft').value&&!confirm('用示例替换当前输入框中的内容？'))return;$('#draft').value='贵阳的街头，总能闻到小吃的香气。\n（切至铁板特写）\n有人停下脚步，听一段熟悉的前奏。\n晚上在街头吃东西。';return
 case 'match':{let text=$('#draft').value
 if($('#noweb').checked&&Object.values(S.locked).some(k=>k.startsWith('65-'))){flash('有已锁定的网络镜头，请先解锁再切换');return}
 if(S.draft!==text&&Object.keys(S.locked).length&&!confirm('原稿改变会清空旧建议锁定，继续吗？'))return
 if(S.draft!==text){S.locked={};S.picks={};S.avoid={}}
 S.draft=text;S.noWeb=$('#noweb').checked

 save('更新原稿建议');return script()}
 case 'lock':case 'next':case 'pick':case 'exclude':{let l=draftRows[i],k=S.locked[i]||l.includes(S.picks[i])&&S.picks[i]||l[0]
 if(cmd==='lock'){if(S.locked[i])delete S.locked[i];else S.locked[i]=k}
 if(cmd==='next'){if(l.length<2)return flash('没有更多候选');S.picks[i]=l[(l.indexOf(k)+1)%l.length]}
 if(cmd==='exclude'){(S.avoid[i]??=[]).push(k)}
 if(cmd==='pick'){let item=getByKey(k);addCut(item,item.t,Math.min(item.t+2,item.dur))}
 save();return script()}
 case 'disk':S.offline=S.offline.includes(x)?S.offline.filter(d=>d!==x):[...S.offline,x];save('切换模拟盘状态 '+x);return disk()
 case 'lab':return lab(x)
 case 'simstate':S.tasks[activeReq]=i;save('演练 '+activeReq+' / '+demos[activeReq][i+2]);return lab(activeReq)
 case 'feedback':return popup('评审反馈 · '+x,field('类型','<select id="kind">'+opts(['改进建议','交互问题','数据问题','范围调整'])+'</select>')+field('具体内容','<textarea id="fb" placeholder="记录看到的现象、期望和复现步骤"></textarea>')+btn('写入研发记录','writefb:'+x,'note','primary'))
 case 'writefb':{let text=$('#fb').value.trim();if(!text){dialog.showModal();return flash('请输入反馈内容')}S.feedback.unshift({kind:$('#kind').value,text,id:x,time:new Date().toLocaleString('zh-CN')});save('评审反馈 '+x);return go('note')}
 case 'resolve':S.feedback[i].done=!S.feedback[i].done;save('反馈状态变更');return note()
 case 'review':return popup('登记人工评审 · '+x,banner('这里只登记评审者判断。正式验收需附实测证据。')+['待验收','需修复','已复核'].map(s=>btn(s,'teststatus:'+x+'|'+s,'','line')).join(' '))
 case 'teststatus':{let [id,s]=x.split('|');S.review[id]=s;save(id+' '+s);close();return note()}
 case 'resetfilter':rdSearch=flagFilter=rdFilter='';return settings()
 case 'backup':return download('镜寻Demo-本机记录.json',JSON.stringify(S,null,2),'application/json')
 case 'restore':return popup('恢复演练',banner('为避免覆盖评审数据，本 Demo 仅演示迁移检查，备份文件可独立查看。')+btn('进入恢复演练','lab:F04','','primary'))
 case 'outlog':return download('镜寻Demo-评审记录.md',['# 镜寻 D05 评审记录','## 评审反馈',...S.feedback.map(f=>'- '+[f.time,f.id,f.kind,f.text,f.done?'已处理':'待处理'].join('　')),'## 验收计划',...tests.map(t=>'- '+t[0]+' '+t[2]+'　'+(S.review[t[0]]||'待验收')),'## 演示操作',...S.log.map(l=>'- '+l.join('　'))].join('\n'))
 case 'notesout':return download('镜寻-片段笔记.md',S.notes.map(m=>'- '+stamp(getByKey(m.key))+'　'+m.text).join('\n'))
 case 'close':return close()
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]');if(!b)return
 const act=b.dataset.do
 if(act.startsWith('suggest:')){checkpoint();return lookup(b.textContent)}
 handle(act)
})
document.addEventListener('input',e=>{
 if(['tin','tout'].includes(e.target.id))drawRange()
 if(e.target.id==='rf'){rdSearch=e.target.value;map()}
})
document.addEventListener('change',e=>{
 let t=e.target,v=t.value
 if(t.id==='origin')scope=v
 if(t.id==='orient')orient=v
 if(t.id==='duration')duration=v
 if(t.id==='permit')permit=v
 if(t.id==='sort'){sort=S.sort=v;save()}
 if(['origin','orient','duration','permit','sort'].includes(t.id))library()
 if(t.id==='project'){S.project=v;save();render()}
 if(t.id==='group'){rdFilter=t.selectedIndex?v:'';map()}
 if(t.id==='phase'){flagFilter=t.selectedIndex?v:'';map()}
})
$('#image').onchange=e=>{let f=e.target.files[0];if(f)similar(0,f);e.target.value=''}
$('#files').onchange=async e=>{
 const files=Array.from(e.target.files);e.target.value='';if(!files.length)return
 for(const f of files.slice(0,12)){
 let v=10000+temp.length,url=URL.createObjectURL(f),still=f.type.startsWith('image/'),audio=f.type.startsWith('audio/'),tag=document.createElement(still?'img':audio?'audio':'video')
 try{await new Promise((res,rej)=>{tag.onerror=rej;tag.onload=res;tag.onloadeddata=res;tag.src=url;setTimeout(rej,9000)})}catch{URL.revokeObjectURL(url);continue}
 if(still)images[v]=url
 else if(!audio){const cv=document.createElement('canvas');cv.width=360;cv.height=Math.max(1,Math.round(360*tag.videoHeight/tag.videoWidth));cv.getContext('2d').drawImage(tag,0,0,cv.width,cv.height);images[v]=cv.toDataURL()}
 temp.unshift({v,id:v,t:0,frames:[[v,0]],w:tag.videoWidth||tag.width||1,h:tag.videoHeight||tag.height||1,file:f.name,title:f.name,dur:tag.duration||0,local:url,origin:'未知',dir:'临时预览',drive:'本地',audio,still})
 }
 go('all');flash('临时文件仅用于预览，刷新后释放')
}
document.addEventListener('keydown',e=>{if(dialog.open||e.target.closest('input,textarea,select'))return
 if(e.key==='Escape'&&sel)handle('back')
 if(e.key==='/'&&$('#q')){e.preventDefault();$('#q').focus()}
 if(sel&&$('#tin')&&['i','o'].includes(e.key.toLowerCase()))handle(e.key.toLowerCase()==='i'?'in':'out')
})
dialog.addEventListener('cancel',()=>{if($('#hint'))document.body.append($('#hint'))})
/*ORGANIZE*/
render()
function visual(id,choice){
 const group=id[0],j=choice??0
 let title='',content=''
 const strip=(ids)=>'<div class="simstrip">'+ids.map(n=>media(n)).join('')+'</div>'
 const boxes=(vals)=>'<div class="simgrid">'+vals.map(([t,s])=>'<div><small>'+esc(t)+'</small><b>'+esc(s)+'</b></div>').join('')+'</div>'
 const bar=(t,n)=>'<div class="progress"><span>'+esc(t)+'</span><progress value="'+n+'" max="100"></progress><small>'+n+'%</small></div>'
 if(id==='A03'||id==='A09'||id==='A10'||id==='A05')content='<div class="simclip">'+media(4003)+'<div><b>你最喜欢哪首歌的前奏？</b><p>抖音 · MusicExample</p><code>v.douyin.com/f4BNTzbPp58/</code><p>'+esc(id==='A03'&&j===2?'只保存 URL，未关联时间点':'00:20　米兰的小铁匠　 /　00:56　Billie Jean')+'</p></div></div>'
 else if(id==='A11')content=boxes([['来源类型','AI 生成'],['工具与版本','生成工具示例 / v'+(j===0?'1':'2')],['提示词示意','街道远景，清晨薄雾'],['关联参考','仅存引用 · 不上传']])
 else if(id==='A13')content=boxes([['个人备注','保留原声'],['共享备注','仅取画面'],['状态',['等待人工解决','保留原声','仅取画面'][j]]])
 else if(id==='A01'||id==='A04')content=boxes([['目录',id==='A01'?'旅拍':'下载收件箱'],['样本',id==='A01'?'顶层 43 条':'1 条视频和 1 份笔记'],['动作',id==='A01'?'不移动原片':['等待写入完成','只读引用','附加外部笔记'][j]],['素材变更','0 个原件']])
 else if(id==='A07')content=boxes([['作者','MusicExample'],['拍摄日期','未核实'],['采集说明','附带歌单'],['用途','待确认']])
 else if(id==='B03'||id==='F05')content=bar('画面索引',100)+bar('对白分析',j===2?78:36)+bar('文字识别',j===2?52:12)+boxes([['处理策略','跳过已完成项'],['待处理','独立重试队列']])
 else if(id==='B09')content=boxes([['左侧','0064　02:24'],['右侧','0065　00:06'],['归组',j===1?'2 个独立镜头':'1 组 / 2 段'],['保留原件','全部保留']])
 else if(id==='B07'||id==='F02'||id==='F06')content=boxes([['索引点','3,230'],['缓存范围',id==='B07'?['代表画面','星标时间窗','项目已选段'][j]:'演示样本'],['资源策略','播放优先于转写'],['清理范围','仅可重建项']])
 else if(id==='B13'||id==='B01'||id==='B04'||id==='B08'||id==='F04')content=boxes([['来源 A','Archive / 0064'],['来源 B','备份路径 / 0064'],['关联判断',id==='B08'?'相同内容':'需核对版本'],['现有收藏','单独保留并映射']])
 else if(id==='C04'||id==='C05'||id==='C14')content=strip([4000,4001,4002,4003,4004])+boxes([['时间坐标','00:56 · 街访'],['屏幕文字','Billie Jean'],['歌单笔记','10 分'],['说话人','未实测，不作归因']])
 else if(id==='C07'||id==='C08'||id==='C09')content=strip([237,64,2103])+boxes([['地点','贵阳 · 目录线索'],['夜间',id==='C07'&&j===1?'偏好已放宽':'第一段为白天'],['街边','仅第一段可确认'],['进食','第三段在室内']])
 else if(id==='C16')content=(j===0||j===4?banner('未建立可识别身份的样本。'):boxes([['匿名组 A','人物 01 · 待确认'],['匿名组 B',j===2?'已并入 A':'人物 02 · 待确认'],['保留范围','本地演示'],['姓名','未填写']]))
 else if(id==='C19')content=strip([[64,3],[31,100],[237,288]][j])
 else if(group==='C')content=strip([31,64,3,2103])+boxes([['当前演示','候选范围 02:21 – 02:30'],['状态说明','仅预估，未执行新推理']])
 else if(group==='D')content=boxes([['所在专题','旅行项目'],['引用片段','街边小桌 · 00:24'],['用户判断','先保留为候选'],['已采用','由项目记录决定']])
 else if(id==='E09'||id==='E08'||id==='E04')content=strip([237,64,4003])+boxes([['项目',S.project],['已选范围',project().length+' 段'],['时间基','保留原文件时间戳'],['导出状态','仅预演，未生成工程']])
 else if(id==='E10')content='<pre>search_clips("贵阳街头")\n  ↳ 0059　00:24　街边小桌\n  ↳ 0064　02:24　铁板小吃\n'+(j===1?'draft_selection　允许预览':'write_files　关闭')+'</pre>'
 else if(id==='E13')content=bar('检查步骤',(j+1)*25)+boxes([['原稿','逐字保留'],['制作权限','等待明确指令']])
 else if(id==='E03')content=boxes([['指定企业','无实拍证据'],['普通车间',j===1?'仅供说明':'不自动采用']])
 else if(id==='F01')content=boxes([['服务监听','127.0.0.1'],['外部模型','不调用'],['人脸识别','未启用'],['采集链接','仅保留文字']])
 return '<div class="simulation">'+content+'</div>'
}

function route(){
 const name=location.hash.slice(1)
 if(name&&Object.hasOwn(views,name))go(name)
 else if(req.some(r=>r[0]===name)){go('settings');lab(name)}
 else if(/^\d+-\d+$/.test(name))openAsset(getByKey(name))
}
addEventListener('hashchange',route)
route()
