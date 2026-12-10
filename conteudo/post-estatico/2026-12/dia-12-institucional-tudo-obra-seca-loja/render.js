const {chromium}=require('playwright');
const path=require('path');
(async()=>{
  const b=await chromium.launch();
  const p=await b.newPage({viewport:{width:1080,height:1350}});
  await p.goto('file:///'+path.resolve('post-01.html').split(path.sep).join('/'));
  await p.waitForTimeout(1500);
  await p.screenshot({path:'posts prontos/post-01.png'});
  await b.close();
  console.log('ok');
})();
