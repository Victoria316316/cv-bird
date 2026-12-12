// 画布、标题排版、纸张套印、镜头移动与转场。宽屏成片与交互播放器共用此文件。
window.Film = (() => {
  const themes = {
    crimson:{B:'#c8424c',K:'#211a21',L:'#f5e6d1',A:'#812e3e',disc:'#e37a75',ink:'#211a21',rule:'#822d3b'},
    lilac:{B:'#c8b9d6',K:'#261f31',L:'#f7e9db',A:'#8c769e',disc:'#e4d7e4',ink:'#261f31',rule:'#8d7898'},
    night:{B:'#241f29',K:'#261c25',L:'#f1dfcb',A:'#c24c58',disc:'#593441',ink:'#f4e7dc',rule:'#6c505d'}
  };
  const sans='"Noto Sans CJK SC","Microsoft YaHei","PingFang SC",Arial,sans-serif';
  const serif='"Dossier Song","Noto Serif CJK SC","Songti SC","SimSun",serif';
  const latin='Georgia,"Times New Roman",serif';
  const mono='"Courier New","Noto Sans CJK SC","Microsoft YaHei",monospace';
  const clamp=(x,lo=0,hi=1)=>Math.max(lo,Math.min(hi,x));
  const ease=x=>1-Math.pow(1-clamp(x),3);
  let texture;
  function grain(c,w,h){
    if(!texture){const tile=document.createElement('canvas');tile.width=tile.height=160;
      const g=tile.getContext('2d'), im=g.createImageData(160,160);let seed=21409;
      for(let i=0;i<im.data.length;i+=4){seed=(seed*1664525+1013904223)>>>0;const v=seed%2?255:0;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=(seed>>>24)%21;}
      g.putImageData(im,0,0);texture=tile;}
    c.fillStyle=c.createPattern(texture,'repeat');c.fillRect(0,0,w,h);
  }
  function text(c,str,x,y,size,family,color,maxWidth=1e5,weight='normal'){
    if(!str)return;c.font=weight+' '+size+'px '+family;
    let actual=c.measureText(str).width;
    if(actual>maxWidth)c.font=weight+' '+Math.max(8,size*maxWidth/actual)+'px '+family;
    c.fillStyle=color;c.fillText(str,x,y);
  }
  function lines(c,str,x,y,size,w,pitch,color){
    c.font=size+'px '+sans;let row=0;
    for(const para of str.split('\n')){
      let part='';
      for(const unit of (para.match(/[A-Za-z0-9]+(?:[.’'-][A-Za-z0-9]+)*|./gu)||[])){
        if(part&&c.measureText(part+unit).width>w){c.fillText(part.trimEnd(),x,y+row++*pitch);part=unit.trimStart();}
        else part+=unit;
      }c.fillStyle=color;c.fillText(part.trimEnd(),x,y+row++*pitch);
    }return row;
  }
  function rule(c,x,y,x2,y2,col,width=1){c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.lineWidth=width;c.strokeStyle=col;c.stroke();}
  function art(c,s,p,x,y,scale,t){
    c.save();c.translate(x,y);c.scale(scale,scale);
    const drift=Math.sin(t*.43)*8;
    c.translate(drift,0);
    // 印刷网点与错位圆版。
    c.fillStyle=p.disc;c.beginPath();c.ellipse(310,250,195,195,0,0,Math.PI*2);c.fill();
    c.save();c.beginPath();c.arc(310,250,195,0,2*Math.PI);c.clip();c.globalAlpha=.38;
    for(let i=-36;i<90;i++)rule(c,90+i*6+drift,40,280+i*6+drift,465,p.B,1.15);
    c.restore();
    c.save();c.setLineDash([2,7]);c.strokeStyle=p.rule;c.lineWidth=1.6;c.beginPath();c.arc(310,250,204,.13,5.89);c.stroke();c.restore();
    for(let j=0;j<2;j++){const a=.20+j*3+Math.sin(t*.22)*.025;const xx=310+Math.cos(a)*210,yy=250+Math.sin(a)*210;rule(c,xx-5,yy,xx+5,yy,p.ink,1.4);rule(c,xx,yy-5,xx,yy+5,p.ink,1.4);}
    c.translate(2*Math.sin(t*.66),3*Math.cos(.38*t));PLATES.draw(s.art,c,p,t);
    c.restore();
  }
  function render(canvas,data,index,t,{mobile=false,transition=true,flat=false}={}){
    const c=canvas.getContext('2d',{alpha:false}), s=data.scenes[index],p=themes[s.palette]||themes.crimson;
    const W=mobile?800:1600,H=mobile?1040:900;
    c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);c.globalAlpha=1;c.textAlign='left';
    c.fillStyle=p.B;c.fillRect(0,0,W,H);
    const pad=mobile?49:83, mid=mobile?62:66;
    const ink=p.ink, light=p.L, night=s.palette==='night';
    const cover=s.kind==='cover',contact=s.kind==='contact',num=String(index+1).padStart(2,'0');
    const en=s.category.toUpperCase(),n=String(data.scenes.length).padStart(2,'0');
    c.fillStyle=p.A;
    if(!mobile){
      c.globalAlpha=.21;c.beginPath();c.moveTo(1345,0);c.lineTo(1600,0);c.lineTo(1600,900);c.lineTo(994,900);c.closePath();c.fill();c.globalAlpha=1;
    }
    rule(c,pad,mid+21,W-pad,mid+21,p.rule,1.5);
    text(c,data.roman+'   /   '+s.date,pad,mid, mobile?18:20,mono,ink,W*.65);
    c.textAlign='right';text(c,num+'  /  '+n,W-pad,mid,20,mono,ink);c.textAlign='left';
    const scale=mobile?.88:(cover?1.51:1.49);
    // 开场用剪影特写揭幕，镜头后拉，留出完整的阅读区域。
    const running=transition&&!flat;
    const reveal=running?ease(t/(cover?1.75:1.45)):1;
    const phase=running?clamp(t/s.seconds):.5;
    const zoom=1+(1-reveal)*(cover?.85:.65)+(phase-.5)*.065;
    const shift=(index%2?1:-1)*(1-reveal)*(mobile?95:225);
    const artX=(mobile?139:718)+shift-(zoom-1)*scale*310;
    const artY=(mobile?67:77)-(zoom-1)*scale*250+(1-reveal)*55;
    art(c,s,p,artX,artY,scale*zoom,flat?0:t);
    c.save();
    const entry=running?ease((t-.12)/1.05):1;c.translate((1-entry)*-64,0);c.globalAlpha=running?entry:1;
    const left=pad, textW=mobile?W-2*pad:690;
    if(cover){
      const base=mobile?594:234;
      text(c,data.name+'     /     '+s.category,left,base,mobile?22:23,sans,ink,textW);
      const parts=data.englishTitle.trim().split(/\s+/),last=parts.pop()||'',first=parts.join(' ');
      if(mobile){
        text(c,data.englishTitle,left,base+81,79,latin,light,textW,'italic');
        text(c,data.filmTitle,left,base+161,65,serif,ink,textW,'bold');
        text(c,s.title,left,base+225,30,sans,ink,textW);
        text(c,s.subtitle,left,base+270,24,sans,ink,textW);
      }else{
        text(c,first||last,left-7,base+145,150,latin,light,744);
        text(c,first?last+'.':'',left-8,base+279,156,latin,light,690,'italic');
        text(c,data.filmTitle,left,base+377,64,serif,ink,textW,'bold');
        text(c,s.title+'  /  '+s.subtitle,left,base+437,25,sans,ink,715);
      }
    }else{
      const base=mobile?592:244;
      text(c,en,left,base,22,mono,ink,textW,'bold');
      text(c,s.title,left-3,base+(mobile?83:113),mobile?70:92,serif,night?light:ink,textW,'bold');
      c.fillStyle=ink;
      lines(c,s.subtitle,left,base+(mobile?135:197),mobile?26:31,textW,mobile?40:52,ink);
      if(contact){
        text(c,data.email,left,base+(mobile?251:335),mobile?42:50,latin,light,textW);
        text(c,data.phone,left,base+(mobile?310:395),mobile?29:32,mono,ink,textW);
      }else{
        const numberIn=running?ease((t-1.1)/.85):1; c.globalAlpha*=numberIn;c.translate(0,(1-numberIn)*18);
        const my=base+(mobile?275:385);
        rule(c,left,my-(mobile?69:99),left+75,my-(mobile?69:99),p.rule,3);
        text(c,s.metric,left-2,my,mobile?74:108,latin,night?light:p.K,textW,'italic');
        text(c,s.caption,left,my+(mobile?40:50),mobile?23:25,sans,ink,textW);
      }
    }
    c.restore();
    const foot=H-(mobile?47:54);
    rule(c,pad,foot-33,W-pad,foot-33,p.rule,1.5);
    text(c,cover?data.englishTitle.toUpperCase():s.org,pad,foot,mobile?17:19,mono,ink,mobile?550:1040);
    c.textAlign='right';text(c,cover?'OPENING TITLES':contact?'END TITLES':'CH. '+num,W-pad,foot,mobile?15:18,mono,ink,mobile?132:255);c.textAlign='left';
    grain(c,W,H);
    // 斜向遮幅从上一镜尾部合拢，在下一镜头开始时揭开。
    if(transition&&!flat){
      const closing=t>s.seconds-.42&&index<data.scenes.length-1;
      const opening=t<.46&&index>0;
      if(closing||opening){
        const prog=closing?clamp((t-s.seconds+.42)/.42):1-clamp(t/.46);
        const edge=-H*.22+(W+H*.22)*prog;
        c.fillStyle='#211b24';c.beginPath();c.moveTo(0,0);c.lineTo(edge+H*.22,0);c.lineTo(edge,H);c.lineTo(0,H);c.fill();
        if(prog>.01&&prog<.99)rule(c,edge+H*.22,0,edge,H,p.L,3);
      }
    }
  }
  return {render,themes};
})();
