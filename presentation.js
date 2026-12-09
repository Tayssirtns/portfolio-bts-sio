(()=>{
 const sections=[...document.querySelectorAll('.oral-slide')];
 const links=[...document.querySelectorAll('.oral-chapters a')];
 const bar=document.querySelector('#oral-progress-bar');
 const projection=document.querySelector('#projection');
 projection.addEventListener('click',()=>{
  const active=document.body.classList.toggle('oral-projection');
  projection.setAttribute('aria-pressed',String(active));
  projection.textContent=active?'Quitter la projection':'Mode projection';
 });
 const update=()=>{
  const y=window.scrollY+Math.min(220,window.innerHeight*.3);
  let current=sections[0];for(const s of sections){if(s.offsetTop<=y)current=s;}
  for(const a of links){if(a.hash==='#'+current.id)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current');}
  const max=document.documentElement.scrollHeight-window.innerHeight;
  bar.style.width=(max>0?Math.min(100,Math.max(0,window.scrollY/max*100)):0)+'%';
 };
 let frame=false;addEventListener('scroll',()=>{if(!frame){frame=true;requestAnimationFrame(()=>{update();frame=false;});}},{passive:true});addEventListener('resize',update);update();
 const dialog=document.querySelector('#proof-dialog'),img=document.querySelector('#proof-image'),caption=document.querySelector('#proof-caption');let opener;
 for(const b of document.querySelectorAll('[data-image]'))b.addEventListener('click',()=>{opener=b;img.src=b.dataset.image;img.alt=b.dataset.caption;caption.textContent=b.dataset.caption;dialog.showModal();});
 document.querySelector('#close-proof').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>opener?.focus());
})();
