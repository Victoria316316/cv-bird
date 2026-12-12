// 原创矢量剪影。每幅的本地画布为 600 × 560。可直接修改路径、坐标和运动速度。
// K 墨黑，L 高光，A 套印色，B 背景色。所有镜头共用同一套绘图工具。
window.PLATES = (() => {
  const paths = new Map();
  const path = d => { if (!paths.has(d)) paths.set(d, new Path2D(d)); return paths.get(d); };
  function tools(c, p) {
    const fill = (d, color=p.K) => { c.fillStyle=color; c.fill(path(d)); };
    const wire = (d, color=p.K, w=2) => { c.lineWidth=w; c.lineCap='round'; c.lineJoin='round'; c.strokeStyle=color; c.stroke(path(d)); };
    const line=(x,y,X,Y,color=p.K,w=2)=>{c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=w;c.lineCap='round';c.strokeStyle=color;c.stroke();};
    const el=(x,y,rx,ry,col=p.K,angle=0)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,angle,0,Math.PI*2);c.fill();};
    const ring=(x,y,r,col,w=2)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.stroke();};
    const local=(x,y,a,fn)=>{c.save();c.translate(x,y);c.rotate(a);fn();c.restore();};
    return {fill,wire,line,el,ring,local,...p};
  }
  function magpie(c,g,t) {
    const {fill,wire,line,el,ring,local,K,L,A,B}=g;
    // 一把老钥匙成为喜鹊的栖木。
    local(305,398,-.16,()=>{
      line(-93,0,331,0,K,15);line(-92,-4,330,-4,L,2);
      fill('M198 0h58v42h-13V24h-12v13h-16V16h-17Z');
      ring(-130,0,39,K,12);ring(-130,0,28,K,3);
      for(let i=0;i<8;i++)line(-96+i*4,-9,-96+i*4,9,K,2);
    });
    // 尾羽、胸口和肩羽分别上色。
    local(335,286,Math.sin(t*.85)*.033,()=>{
      fill('M-36 -50C-65 -16 -118 34 -171 88L-293 189Q-280 193 -253 180L-119 104L-247 199Q-222 197 -185 176L-59 91L-205 201Q-171 195 -112 155L-2 77L35 14Z');
      wire('M-247 173Q-164 124 -63 51M-196 172Q-92 99 -38 52',A,2);
    });
    fill('M155 350Q169 316 204 274C228 239 237 204 264 171Q296 134 341 124C341 88 377 58 420 65Q460 69 470 104L526 123L472 128Q458 148 445 168Q451 211 430 252Q409 297 372 327Q339 359 283 359L243 375L251 352Q211 365 178 368L195 350Z');
    // The beak has a separate, fine cutting edge.
    fill('M465 109L528 122L467 121Z',L);wire('M468 122L516 123',K,1);
    fill('M398 167Q426 165 445 153Q455 200 430 248Q411 282 375 312Q354 326 336 332C368 276 392 228 398 167Z',L);
    fill('M204 309Q228 238 266 189Q298 150 355 145Q368 148 374 164Q357 193 313 221L278 238L229 295Z',L);
    fill('M189 346Q223 298 263 254Q302 214 358 172Q369 164 378 167Q365 199 322 249L230 331L248 301Z');
    fill('M212 341L321 221L343 199Q302 260 235 319Z',A);
    for(let i=0;i<8;i++)wire('M'+(200+i*5)+' '+(343-i*2)+'Q'+(263+i*8)+' '+(294-i*6)+' '+(322+i*5)+' '+(220-i*7),i%3===0?L:A,i%3===0?1.5:1);
    for(let i=0;i<6;i++)wire('M'+(278+i*8)+' '+(185-i*4)+'q13 -12 25 -14',K,1.2);
    el(430,96,6.6,6.6,L); el(431,96,3.7,3.7,K);el(432,94,1.2,1.2,L);
    wire('M353 91Q385 61 422 72',A,2);
    for (let i=0;i<6;i++)wire('M'+(347+i*6)+' '+(130-i*2)+'l10 -6',A,1);
    wire('M313 345L307 370L316 394M349 338L336 362L343 390',K,6);
    wire('M315 393q-18 -8 -25 4m25 -4q9 -6 16 0m12 -3q-13 -7 -21 1m22 -2q10 -4 16 1',K,4);
  }
  function book(c,g,t) {
    const {fill,wire,line,el,K,L,A,B,local}=g;
    local(304,300,-.12,()=>{
      fill('M-216 -92Q-128 -140 -9 -92Q88 -152 199 -116L219 103Q104 75 -1 141Q-97 96 -213 126Z');
      fill('M-211 -107Q-100 -145 -9 -99L-2 118Q-105 70 -210 106Z',L);
      fill('M-8 -99Q95 -150 190 -126L203 82Q87 64 -1 118Z',A);
      for(let j=0;j<10;j++){wire('M-190 '+(-80+j*16)+'Q-105 '+(-105+j*16)+' -31 '+(-73+j*16),K,j===0?3:1.3);wire('M18 '+(-77+j*16)+'Q86 '+(-108+j*16)+' 165 '+(-101+j*16),K,j===0?3:1.3);}
      fill('M121 -125L137 -127L148 -19L139 -28L129 -15Z');
      wire('M-208 116Q-100 82 -2 131Q101 76 209 93',L,2);
    });
    local(303,214,.15*Math.sin(t),()=>{fill('M-4 19Q-47 -31 -90 -37Q-80 -84 -67 -120Q-26 -98 -4 -39Q10 -77 66 -100L56 -27Q18 -12 -4 19Z',L);wire('M-4 17Q-18 -43 -58 -91M-2 11Q19 -36 46 -61',K,2);});
  }
  function thread(c,g,t){
    const {fill,wire,line,el,local,K,L,A}=g;
    wire('M38 398C125 273 241 505 362 399C427 344 471 345 569 385',K,3);
    local(292,283,-.27,()=>{
      fill('M-106 -131H110L94 -99L88 99L105 126H-109L-91 97L-92 -98Z');
      el(0,-126,111,26,K);el(0,-132,98,18,L);el(0,-132,24,7,K);el(-1,126,109,25,K);
      for(let j=0;j<34;j++){const y=-104+j*6;wire('M-88 '+y+'Q0 '+(y+35)+' 89 '+(y+1),j%4===0?L:A,j%4===0?2.4:1.6);}
      wire('M-106 122Q-30 158 95 129',L,2);
    });
    local(408,242,-.5+Math.sin(t*.85)*.11,()=>{fill('M-5 -145Q0 -163 5 -145L2 115L0 161L-2 113Z');el(0,-131,1.9,10,L);});
    wire('M468 127Q552 104 538 171T478 256',A,3);
  }
  function stage(c,g,t){
    const {fill,wire,line,el,local,K,L,A}=g;
    for(let i=0;i<2;i++)local(255+i*170,105,(i?1:-1)*.28+Math.sin(t*.85+i)*.17,()=>{c.globalAlpha=.48;fill('M-16 2L-110 282H110L16 2Z',L);c.globalAlpha=1;fill('M-21 -27H21V6H-21Z');});
    line(88,77,527,77,K,9);line(88,100,527,100,K,5);
    for(let i=0;i<11;i++)line(90+i*39,99,119+i*39,78,K,3);
    local(313,256,.13,()=>{
      fill('M-41 -83Q-43 -129 0 -132Q43 -130 41 -83V-22Q42 18 0 21Q-40 21 -41 -22Z');
      for(let j=0;j<9;j++)line(-27,-100+j*12,26,-100+j*12,j%2?A:L,2);
      wire('M-55 -44V-17Q-53 37 0 39Q53 37 55 -17V-44',K,9);
      line(0,40,0,139,K,10);el(0,141,64,10,K);
    });line(104,423,510,423,K,6);line(138,435,485,435,K,2);
  }
  function cat(c,g,t){
    const {fill,wire,line,el,local,K,L,A}=g;
    el(313,417,165,16,K);el(302,413,140,6,A);
    wire('M401 316C504 264 505 372 423 379',K,17);
    fill('M157 294Q283 309 427 287Q426 367 372 402Q300 431 226 395Q172 360 157 294Z');
    el(290,292,136,21,K);el(290,288,117,13,L);
    fill('M208 296Q218 262 249 243Q230 217 236 182L221 129L267 153Q299 140 327 153L362 113L365 179Q384 198 370 228Q354 255 334 261Q367 263 379 294Z');
    fill('M236 146L258 157L247 168ZM345 150L357 130L356 159Z',A);
    wire('M255 200q11 10 21 0m40 -4q10 9 21 -2',L,3);
    fill('M291 210l10 -2l-4 7Z',L);
    for(let i=0;i<3;i++){line(268,217+i*4,213,208+i*10,K,1.5);line(326,214+i*4,381,195+i*13,K,1.5);}
    wire('M220 335Q270 386 328 387',L,2);
    local(0,Math.sin(t*1.6)*8,0,()=>{wire('M403 252C437 224 394 221 418 190M428 259C465 223 428 213 448 193',A,3);});
  }
  function network(c,g,t){
    const {fill,wire,line,el,ring,local,K,L,A,B}=g;
    local(307,267,.15*Math.sin(t*.82),()=>{
      const pts=[[-147,-54],[-28,-128],[133,-82],[115,78],[-98,108]];
      pts.forEach(([x,y],i)=>{let next=pts[(i+1)%pts.length];line(x,y,next[0],next[1],K,3);line(0,0,x,y,K,6);ring(x,y,34,K,4);el(x,y,23,23,K);el(x-5,y-7,8,8,L);});
      el(0,0,56,56,K);ring(0,0,44,L,2);ring(0,0,32,A,3);el(0,0,11,11,L);
    });fill('M294 323h26l17 91h62v13H229v-13h52Z');
  }
  function speaker(c,g,t){
    const {fill,wire,line,el,local,K,L,A}=g;
    local(301,280,-.27+Math.sin(t*.85)*.039,()=>{
      fill('M-135 -32H-86L133 -109V106L-85 33H-135Z');el(135,-2,23,109,K);el(137,-2,14,89,L);el(138,-2,6,70,K);
      fill('M-75 31L-37 41L-51 120H-78L-89 111Z');line(-66,48,-76,101,A,3);
      wire('M-68 -21L111 -80M-75 13L110 66',L,2);
      for(let i=0;i<5;i++)line(-127+i*7,-24,-127+i*7,23,A,2);
      for(let i=0;i<3;i++){let x=173+i*16;wire('M'+x+' '+(-43-i*10)+'q'+(17+i*4)+' '+(44+i*10)+' 0 '+(86+i*21),K,3);}
    });
  }
  function lamp(c,g,t){
    const {fill,wire,line,el,local,K,L,A}=g;
    fill('M76 397h28v-58h36v25h23v-46h37v51h43v-88h34v116h37v-77h48v77h36v-57h41v57h39v-81h26v81h42v35H76Z',A);
    fill('M279 410h17l3 -187h12l4 187h17v14h-53Z');fill('M264 151h78l-11 68l-18 18h-20l-19 -18Z');
    fill('M274 158h25v59h-11ZM308 158h24l-12 59h-12Z',L);fill('M253 151l43 -30l6 -22l7 21l46 31Z');el(302,103,5,8,K);
    line(187,257,416,257,K,4);fill('M197 240h82v27h-82l-17 -12ZM331 263h69l14 12l-14 12h-69Z');line(206,252,262,252,L,2);line(343,275,392,275,L,2);
    for(let i=0;i<3;i++)local(380+i*24,160-i*10+Math.sin(t+i)*10,0,()=>wire('M-8 0Q-5 -5 0 0Q4 -7 9 -5',K,2));
  }
  function pen(c,g,t){
    const {fill,wire,line,el,local,K,L,A}=g;
    wire('M100 394Q182 319 218 377T343 379Q395 334 435 380',A,3);
    local(308,267,.64+.10*Math.sin(t*1.1),()=>{
      fill('M-28 -169Q0 -188 28 -169L24 -11L34 15L0 154L-34 15L-24 -12Z');
      fill('M-23 17L0 135L23 17Q0 34 -23 17Z',L);
      el(0,36,6,8,K);line(0,41,0,126,K,2);line(-18,-158,-17,-21,L,3);
      for(let i=0;i<4;i++)line(-23,-14+i*6,23,-14+i*6,A,2);
    });
  }
  function letter(c,g,t){
    const {fill,wire,line,el,local,K,L,A,B}=g;
    local(310,276,-.115+Math.sin(t*.62)*.038,()=>{
      fill('M-177 -86L0 -180L181 -86L182 113H-178Z',L);
      fill('M-162 -81L0 -162L163 -82L1 17Z',A);
      fill('M-123 -116L118 -126L134 -15L-3 61L-123 -5Z',L);
      for(let j=0;j<4;j++)line(-96,-92+j*16,74-j*11,-99+j*16,K,j===0?3:1.5);
      fill('M-177 -82L-4 21L180 -84V111H-177Z',A);
      wire('M-175 110L-34 8M179 110L39 2M-174 -80L-4 22L178 -81',K,3);
      el(-4,20,24,22,K);el(-4,20,16,15,L);fill('M-15 25l13 -18l2 10l10 -1l-13 6Z',K);
    });
  }
  const figures={magpie,book,thread,stage,cat,network,speaker,lamp,pen,letter};
  return { names:Object.keys(figures), draw(id,c,p,t){ c.save();figures[id in figures?id:'magpie'](c,tools(c,p),t);c.restore(); } };
})();
