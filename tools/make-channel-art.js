// Renders channel art from channel/art.html into channel/*.png.
//   node tools/make-channel-art.js
// Profile picture 800x800 (YouTube, TikTok, Instagram, Facebook), YouTube banner 2560x1440, Facebook cover 1640x624,
// for each name. Add a name in NM in art.html and in NAMES here.
const {chromium}=require('playwright');const path=require('path');
const ROOT=path.resolve(__dirname,'..'),U='file://'+path.join(ROOT,'channel','art.html');
const NAMES=['fault','seal'],KINDS={pfp:[800,800],yt:[2560,1440],fb:[1640,624]};
(async()=>{const b=await chromium.launch();
  for(const n of NAMES)for(const[k,[w,h]]of Object.entries(KINDS)){
    const pg=await b.newPage({viewport:{width:w,height:h}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
    await pg.goto(`${U}?name=${n}&kind=${k}`);await pg.waitForSelector('body[data-ready]');
    const f=path.join(ROOT,'channel',`${n}-${k}.png`);await (await pg.$('#art')).screenshot({path:f});
    console.log(f,errs.length?errs:'');await pg.close()}
  await b.close()})();
