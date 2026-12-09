const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
await p.goto('file:///C:/Users/Amanda/OneDrive/Documents/Design-Fast-Sistemas-Construtivos/conteudo/post-estatico/2026-10/dia-13-franquia-prazo-2026/post-01.html');await p.waitForTimeout(1500);
await p.screenshot({path:'C:/Users/Amanda/OneDrive/Documents/Design-Fast-Sistemas-Construtivos/conteudo/post-estatico/2026-10/dia-13-franquia-prazo-2026/posts prontos/post-01.png'});await b.close();})();
