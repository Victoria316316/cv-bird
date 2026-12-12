(() => {
  'use strict';
  const $=id=>document.getElementById(id), screen=$('screen'), player=$('player'),music=$('music');
  const preset=structuredClone(window.RESUME);
  // 内容文件变化后从新版工程起步，避免旧的浏览器草稿盖过 VS Code 修改。
  let revision=2166136261;
  for(const char of JSON.stringify(preset))revision=Math.imul(revision^char.codePointAt(0),16777619)>>>0;
  const key='chen-jingyi.magpie-papers.'+revision.toString(16);
  const fields={name:'中文姓名',roman:'英文姓名',filmTitle:'作品中文名',englishTitle:'作品英文名',email:'邮箱',phone:'电话',label:'目录名称',kind:'页面版式',art:'主视觉剪影',palette:'场景配色',seconds:'镜头时长（秒）',category:'英文分类',title:'镜头标题／封面专业方向',subtitle:'镜头摘要（可换行）',date:'日期或页眉说明',metric:'核心数据或关键词',caption:'数据说明',org:'机构英文名／页脚署名',details:'完整履历（每行一条）'};
  const kinds={cover:'序幕',chapter:'经历',contact:'联系'}, palettes={crimson:'猩红',lilac:'淡紫',night:'墨黑'};
  const artNames={magpie:'喜鹊与钥匙',book:'翻开的书',thread:'线轴与针',stage:'音乐节舞台',cat:'猫与咖啡杯',network:'五点联结',speaker:'扩音器',lamp:'街灯',pen:'钢笔尖',letter:'信封'};
  let data=structuredClone(preset);
  try{const d=JSON.parse(localStorage.getItem(key));if(d?.scenes?.length&&d.scenes.every(s=>Number(s.seconds)>0&&Array.isArray(s.details)))data=d;}catch{}
  let index=0, local=0,playing=false,audioOn=false,raf=0,epoch=0,starts=[],duration=0,dirty=false;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'), mobile=matchMedia('(max-width:580px)');
  const time=s=>Math.floor(s/60).toString().padStart(2,'0')+':'+Math.floor(s%60).toString().padStart(2,'0');
  const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n;};
  function timing(){starts=[];duration=0;for(const s of data.scenes){starts.push(duration);duration+=Number(s.seconds);} $('seek').max=duration;$('total').textContent=time(duration);}
  function meta(){
    const s=data.scenes[index];$('brand').textContent=data.name;$('author').textContent=data.englishTitle;
    $('pageTitle').textContent=data.filmTitle;$('credit').textContent=data.roman+'  /  '+data.name;$('filmSign').textContent=data.englishTitle;
    document.title=data.filmTitle+' · '+data.name;$('chapterCode').textContent='CH. '+String(index+1).padStart(2,'0')+'   /   '+s.category;
    $('chapterName').textContent=s.kind==='cover'?data.filmTitle:s.title;
    $('sceneText').textContent=[s.label,s.title,s.subtitle,s.metric,s.caption,s.kind==='contact'?data.email+' '+data.phone:''].filter(Boolean).join('。');
    [...$('chapters').children].forEach((b,i)=>b.setAttribute('aria-current',String(i===index)));
  }
  function paint(){
    const pos=starts[index]+local;
    Film.render(screen,data,index,local,{mobile:mobile.matches,flat:reduced.matches,transition:playing});
    $('clock').textContent=time(pos);$('seek').value=pos;
  }
  function resize(){const r=screen.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);screen.width=Math.max(1,Math.round(r.width*dpr));screen.height=Math.max(1,Math.round(r.height*dpr));paint();}
  function locate(pos){pos=Math.max(0,Math.min(duration,pos));let i=starts.findIndex((v,j)=>j+1===starts.length||starts[j+1]>pos);if(i<0)i=0;let changed=i!==index;index=i;local=pos-starts[i];if(changed)meta();}
  function soundSync(){
    if(!playing||!audioOn){music.pause();return;}
    if(Number.isFinite(music.duration)&&music.duration>0)music.currentTime=(starts[index]+local)%music.duration;
    music.play().catch(()=>{audioOn=false;soundUI();});
  }
  function soundUI(){const label=audioOn?'关闭配乐':'开启配乐';$('sound').setAttribute('aria-label',label);$('sound').title=label;$('sound').setAttribute('aria-pressed',String(audioOn));$('wave').setAttribute('d',audioOn?'M16 8q5 4 0 8m2-11q8 7 0 14':'m16 9 6 6m0-6-6 6');}
  music.addEventListener('loadedmetadata',()=>{if(audioOn&&playing)music.currentTime=(starts[index]+local)%music.duration;});
  function playUI(){$('playLabel').textContent=playing?'暂停影片':'播放影片';$('playIcon').textContent=playing?'Ⅱ':'▶';$('play').setAttribute('aria-label',$('playLabel').textContent);}
  function pause(){playing=false;cancelAnimationFrame(raf);music.pause();playUI();}
  function tick(now){if(!playing)return;const pos=(now-epoch)/1000;locate(pos);if(pos>=duration)pause();paint();if(playing)raf=requestAnimationFrame(tick);}
  function play(){if(playing){pause();paint();return;}if(starts[index]+local>=duration-.03)locate(0);playing=true;epoch=performance.now()-(starts[index]+local)*1000;playUI();soundSync();raf=requestAnimationFrame(tick);}
  function seek(pos){locate(pos);epoch=performance.now()-pos*1000;paint();soundSync();}
  function select(i){pause();index=i;local=0;meta();paint();}
  function thumbnails(){
    const root=$('chapters');root.replaceChildren();
    data.scenes.forEach((s,i)=>{const b=el('button','chapter'),thumb=el('div','thumb'),cv=el('canvas'),num=String(i+1).padStart(2,'0');cv.width=430;cv.height=182;cv.setAttribute('aria-hidden','true');
      const c=cv.getContext('2d'),p=Film.themes[s.palette];c.fillStyle=p.B;c.fillRect(0,0,430,182);c.fillStyle=p.disc;c.beginPath();c.arc(228,91,78,0,7);c.fill();c.translate(86,-27);c.scale(.46,.46);PLATES.draw(s.art,c,p,1);
      thumb.append(cv,el('span','tag',num));const label=el('div','ct');label.append(el('b','',s.label),el('span','',s.seconds+'s'));b.append(thumb,label);
      b.addEventListener('click',()=>{select(i);player.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});});root.append(b);
    });
  }
  function note(){const s=data.scenes[index],r=$('reading');r.replaceChildren(el('h2','note-title',s.kind==='cover'?data.name:s.title),el('p','note-meta',s.date+'  /  '+s.label),el('p','note-org',s.org));
    const list=el('ul','note-list');s.details.forEach(str=>list.append(el('li','',str)));r.append(list);
    if(s.kind==='contact')for(const [label,url] of [[data.email,'mailto:'+data.email],[data.phone,'tel:'+data.phone.replace(/[^0-9+]/g,'')]]){const a=el('a','contact-link',label);a.href=url;r.append(a);}
    $('prevNote').disabled=index===0;$('nextNote').disabled=index===data.scenes.length-1;
  }
  function adjustNote(step){select(index+step);note();$('reader').scrollTop=0;}
  function setFields(){
    const scope=$('which').value,rec=scope==='profile'?data:data.scenes[Number(scope)],root=$('inputs');root.replaceChildren();
    for(const k of Object.keys(rec).filter(k=>k in fields)){
      const label=el('label','',fields[k]);let input;
      const options={kind:kinds,art:artNames,palette:palettes}[k];
      if(options){input=el('select');for(const [v,name] of Object.entries(options)){const o=el('option','',name);o.value=v;input.append(o);}}
      else if(['details','subtitle'].includes(k)){input=el('textarea');input.rows=k==='details'?5:2;}
      else{input=el('input');if(k==='seconds'){input.type='number';input.min=2;input.max=120;input.step=.5;}if(k==='email')input.type='email';}
      input.value=Array.isArray(rec[k])?rec[k].join('\n'):rec[k];input.name=k;input.required=!['metric','caption','details','org','subtitle'].includes(k);label.append(input);root.append(label);
    }
    $('err').textContent='';dirty=false;
  }
  function editor(){pause();const sel=$('which');sel.replaceChildren();const p=el('option','','全片信息与联系方式');p.value='profile';sel.append(p);
    data.scenes.forEach((s,i)=>{const o=el('option','',String(i+1).padStart(2,'0')+' · '+s.label);o.value=i;sel.append(o);});
    sel.value=String(index);setFields();$('editor').showModal();
  }
  function save(announce=true){
    if(!$('fields').reportValidity())return false;
    let rec=$('which').value==='profile'?data:data.scenes[Number($('which').value)];
    for(const field of $('inputs').querySelectorAll('[name]'))rec[field.name]=field.name==='details'?field.value.split('\n').map(x=>x.trim()).filter(Boolean):field.name==='seconds'?Number(field.value):field.value.trim();
    timing();local=Math.min(local,data.scenes[index].seconds);thumbnails();meta();paint();dirty=false;
    if($('which').value!=='profile')$('which').selectedOptions[0].textContent=String(Number($('which').value)+1).padStart(2,'0')+' · '+rec.label;
    try{localStorage.setItem(key,JSON.stringify(data));if(announce)$('err').textContent='已保存，预览已更新。';}catch{$('err').textContent='预览已更新。请下载内容文件以保留本次修改。';}return true;
  }
  function exportData(){if(!save(false))return;const url=URL.createObjectURL(new Blob(['// 可编辑的简历与分镜数据\nwindow.RESUME = '+JSON.stringify(data,null,2)+';\n'],{type:'text/javascript;charset=utf-8'}));const a=el('a');a.href=url;a.download='resume.js';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);$('err').textContent='已导出 resume.js，请替换工程内的同名文件。';}
  $('play').onclick=play;$('sound').onclick=()=>{audioOn=!audioOn;soundUI();soundSync();};$('seek').oninput=e=>seek(Number(e.target.value));
  $('expand').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await player.requestFullscreen();}catch{player.scrollIntoView();}};
  $('indexJump').onclick=()=>$('index').scrollIntoView({behavior:reduced.matches?'instant':'smooth'});document.querySelector('.brand').onclick=()=>select(0);
  $('detail').onclick=()=>{pause();note();$('reader').showModal();};$('nextNote').onclick=()=>adjustNote(1);$('prevNote').onclick=()=>adjustNote(-1);
  $('edit').onclick=editor;
  let fieldScope;
  $('which').onfocus=()=>{fieldScope=$('which').value;};
  $('which').onchange=()=>{if(dirty){const next=$('which').value;$('which').value=fieldScope;if(!save())return;$('which').value=next;}fieldScope=$('which').value;setFields();};
  $('inputs').oninput=()=>{dirty=true;};$('download').onclick=exportData;$('fields').onsubmit=e=>{e.preventDefault();save();};
  function closeDialog(d){if(d.id==='editor'&&dirty&&!save())return;d.close();}
  document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>closeDialog(d);d.addEventListener('cancel',e=>{e.preventDefault();closeDialog(d);});});
  document.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||e.target.matches('input,select,textarea,button,a'))return;
    if(e.code==='Space'){e.preventDefault();play();}if(e.key==='ArrowRight')select(Math.min(index+1,data.scenes.length-1));if(e.key==='ArrowLeft')select(Math.max(index-1,0));});
  timing();thumbnails();meta();new ResizeObserver(resize).observe(screen);resize();document.fonts.ready.then(resize);document.fonts.load('700 32px "Dossier Song"').then(resize);
})();
