// Genera los iconos de la PWA y la imagen para compartir (img/og.jpg).
// Uso: node fuentes/generar_imagenes.js  (desde la carpeta de la web; necesita Playwright)
const {chromium}=require('playwright'); const path=require('path'); const fs=require('fs');
const R=path.resolve(__dirname,'..');
(async()=>{const b=await chromium.launch();
 const p=await b.newPage({viewport:{width:512,height:512}});
 await p.goto('file://'+R+'/fuentes/icono.html');
 for(const [n,s] of [['icon-512',512],['icon-192',192],['apple-touch-icon',180],['icon-32',32],['icon-16',16]]){
   await p.setViewportSize({width:512,height:512});
   await p.evaluate(s=>{const i=document.getElementById('i');i.setAttribute('width',s);i.setAttribute('height',s);document.body.style.width=document.body.style.height=s+'px'},s);
   await p.setViewportSize({width:s,height:s});
   await p.screenshot({path:R+'/icons/'+n+'.png',clip:{x:0,y:0,width:s,height:s}});
 }
 // maskable: mismo dibujo con margen de seguridad
 await p.setViewportSize({width:512,height:512});
 await p.evaluate(()=>{const i=document.getElementById('i');i.setAttribute('width',512);i.setAttribute('height',512);i.setAttribute('viewBox','-64 -64 640 640');i.querySelector('rect[width="512"]').setAttribute('x',-64);const r=i.querySelector('rect[width="512"]');r.setAttribute('y',-64);r.setAttribute('width',640);r.setAttribute('height',640)});
 await p.screenshot({path:R+'/icons/maskable-512.png',clip:{x:0,y:0,width:512,height:512}});
 const o=await b.newPage({viewport:{width:1200,height:630}});
 await o.goto('file://'+R+'/fuentes/og.html');await o.waitForTimeout(1500);
 await o.screenshot({path:R+'/img/og.jpg',type:'jpeg',quality:86});
 await b.close();})();
