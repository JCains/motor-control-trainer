// Renders the "Find the fault" shorts from the trainer's video mode (index.html#video=N).
// Needs Node with Playwright and ffmpeg. From the repo root:
//   node tools/make-shorts.js            all work orders
//   node tools/make-shorts.js 3 7        just these
// Output in shorts/: find-the-fault-NN.mp4 (1080x1920, H.264, silent AAC track), .srt captions, script.json
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const os=require('os');const {execFileSync}=require('child_process');
const ROOT=path.resolve(__dirname,'..'),OUT=path.join(ROOT,'shorts'),U='file://'+path.join(ROOT,'index.html');
const want=process.argv.slice(2).map(Number).filter(Boolean);
const ts=s=>{const ms=Math.round(s*1000),p=(n,w=2)=>String(n).padStart(w,'0');return `${p(Math.floor(ms/3600000))}:${p(Math.floor(ms/60000)%60)}:${p(Math.floor(ms/1000)%60)},${p(ms%1000,3)}`};
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
  const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto(U);const total=await pg.evaluate(()=>document.querySelectorAll('#pick option:not([value=r])').length);
  const list=want.length?want:Array.from({length:total},(_,i)=>i+1);
  fs.mkdirSync(OUT,{recursive:true});const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'shorts-'));
  const sj=path.join(OUT,'script.json'),script=fs.existsSync(sj)?JSON.parse(fs.readFileSync(sj,'utf8')).filter(s=>!list.includes(s.n)):[];
  for(const n of list){
    const nn=String(n).padStart(2,'0'),dir=path.join(tmp,nn);fs.mkdirSync(dir);
    await pg.goto('about:blank');await pg.goto(`${U}#video=${n}&manual`);await pg.evaluate(()=>document.fonts.ready);
    const frames=await pg.evaluate(()=>window.VID.frames);let cat='',srt='',t=0,k=0;const lines=[];
    for(let i=0;i<frames.length;i++){
      const d=await pg.evaluate(()=>window.VID.next()),f=path.join(dir,String(i).padStart(3,'0')+'.png');
      await pg.screenshot({path:f});cat+=`file '${f}'\nduration ${d}\n`;
      if(frames[i].say){const span=frames[i].say.startsWith('Where')?5:d;k++;srt+=`${k}\n${ts(t)} --> ${ts(t+span)}\n${frames[i].say}\n\n`;lines.push({at:t,say:frames[i].say})}
      t+=d}
    cat+=`file '${path.join(dir,String(frames.length-1).padStart(3,'0')+'.png')}'\n`;fs.writeFileSync(path.join(dir,'list.txt'),cat);
    execFileSync('ffmpeg',['-y','-loglevel','error','-f','concat','-safe','0','-i',path.join(dir,'list.txt'),'-f','lavfi','-i','anullsrc=r=48000:cl=stereo',
      '-vf','fps=30,format=yuv420p','-c:v','libx264','-preset','medium','-crf','18','-c:a','aac','-b:a','96k','-shortest','-movflags','+faststart',path.join(OUT,`find-the-fault-${nn}.mp4`)]);
    fs.writeFileSync(path.join(OUT,`find-the-fault-${nn}.srt`),srt);
    script.push({n,secs:Math.round(t*10)/10,lines});console.log(`#${n}  ${t.toFixed(1)} s`);
  }
  script.sort((a,c)=>a.n-c.n);fs.writeFileSync(sj,JSON.stringify(script,null,1));fs.rmSync(tmp,{recursive:true,force:true});
  if(errs.length)console.log('page errors:',errs);await b.close()})();
