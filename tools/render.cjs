// npm run render，或 node tools/render.cjs 输出路径。预览网站无需安装任何包。
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const { createCanvas, Path2D, GlobalFonts } = require('@napi-rs/canvas');
const root = path.resolve(__dirname,'..');
global.window=global;
global.Path2D=Path2D;
global.document={createElement:()=>createCanvas(160,160)};
GlobalFonts.registerFromPath(path.join(root,'assets/dossier-song.otf'),'Dossier Song');
require('../src/resume.js');require('../src/illustrations.js');require('../src/film.js');
const fps=24;
const canvas=createCanvas(1920,1080);
async function main(){
  const target=path.resolve(process.argv[2]||path.join(root,'export','Magpie-Papers.mp4'));
  fs.mkdirSync(path.dirname(target),{recursive:true});
  const work=fs.mkdtempSync(path.join(path.dirname(target),'render-'));
  const partial=path.join(work,'film.mp4');
  const counts=RESUME.scenes.map(s=>Math.max(1,Math.round(s.seconds*fps)));
  const duration=counts.reduce((sum,count)=>sum+count,0)/fps;
  const command=['-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','pipe:0','-stream_loop','-1','-i',path.join(root,'assets/score.mp3'),'-t',String(duration),'-map','0:v','-map','1:a','-c:v','libx264','-threads','4','-preset','fast','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-af','afade=t=out:st='+Math.max(0,duration-2)+':d=2','-movflags','+faststart',partial];
  const child=spawn('ffmpeg',command,{stdio:['pipe','inherit','inherit']});
  const done=once(child,'close');done.catch(()=>{});child.stdin.on('error',()=>{});
  try{
    await once(child,'spawn');
    for(const [i,s] of RESUME.scenes.entries()){
      console.log((i+1)+'/'+counts.length+'  '+s.label);
      for(let n=0;n<counts[i];n++){
        Film.render(canvas,RESUME,i,n/fps);
        const jpeg=await canvas.encode('jpeg',93);
        await new Promise((resolve,reject)=>child.stdin.write(jpeg,e=>e?reject(e):resolve()));
      }
    }
    child.stdin.end();
    if((await done)[0]!==0)throw Error('FFmpeg 导出失败。');
    fs.copyFileSync(partial,target);console.log(target);
  }finally{
    if(child.exitCode===null)child.kill();
    fs.rmSync(work,{recursive:true,force:true});
  }
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
