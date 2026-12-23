(()=>{
 const root=document.querySelector('#garage'),model=root.querySelector('select'),stage=root.querySelector('figure'),art=stage.querySelector('img');
 const road=stage.querySelector('.nr-road'),topArt=road.querySelector('img'),camera=root.querySelector('.view-switch');
 const isDE=document.documentElement.lang==='de';
 const views=[...camera.querySelectorAll('[data-look]')];
 const setView=overhead=>{
  art.hidden=overhead;road.hidden=!overhead;
  views.forEach(button=>button.setAttribute('aria-pressed',String((button.dataset.look==='top')===overhead)));
 };
 views.forEach(button=>button.addEventListener('click',()=>setView(button.dataset.look==='top')));
 camera.hidden=false;
 const refresh=()=>{
  const opt=model.selectedOptions[0];
  art.src='assets/garage521-'+opt.value+'.svg';
  art.alt=opt.text+(isDE?' · Seitenansicht':' · Side view');
  topArt.src='assets/top523-'+opt.value+'.png';
  topArt.alt=opt.text+(isDE?' · Draufsicht':' · Top view');
  root.querySelector('#ng-handling').textContent=opt.dataset.handling;
  root.querySelector('#ng-boost').textContent='+'+opt.dataset.nitro;
  root.querySelector('h2').textContent=opt.text;
  root.querySelector('.data').textContent=opt.dataset.motor;
  root.querySelector('#power').textContent=opt.dataset.power;
  root.querySelector('#speed').textContent=opt.dataset.speed+' km/h';
  root.querySelector('#count').textContent=String(model.selectedIndex+1).padStart(2,'0')+' / '+model.length;
 };
 function change(step){model.selectedIndex=(model.selectedIndex+step+model.length)%model.length;refresh()}
 model.addEventListener('change',refresh);
 root.querySelectorAll('[data-step]').forEach(button=>button.addEventListener('click',()=>change(Number(button.dataset.step))));
 let touch=null;
 stage.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
 stage.addEventListener('touchcancel',()=>{touch=null},{passive:true});
 stage.addEventListener('touchend',e=>{if(!touch||!e.changedTouches.length)return;const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;touch=null;if(Math.abs(dx)>46&&Math.abs(dx)>Math.abs(dy)*1.6)change(dx<0?1:-1)},{passive:true});
 refresh();
 const trailer=document.querySelector('#trailer'),player=trailer.querySelector('video');
 document.querySelector('#playMovie').addEventListener('click',e=>{
  if(!trailer.showModal)return;e.preventDefault();trailer.showModal();player.play().catch(()=>{});
 });
 trailer.querySelector('button').addEventListener('click',()=>trailer.close());
 trailer.addEventListener('close',()=>player.pause());
 trailer.addEventListener('click',e=>{if(e.target===trailer)trailer.close()});
 document.addEventListener('play',e=>{if(e.target.matches('video,audio'))document.querySelectorAll('video,audio').forEach(el=>{if(el!==e.target&&!el.paused)el.pause()})},true);
 const select=document.querySelector('.nr-help select'),link=document.querySelector('[data-compose]');
 function compose(){
  const de=document.documentElement.lang==='de',bug=select.selectedIndex===0;
  let body=de?'Hallo NightRev Games,\n\n':'Hi NightRev Games,\n\n';
  if(bug)body+=de?'Spielversion und Gerät: \nSo tritt der Fehler auf: \nWas passiert ist: ':'Game version and device: \nSteps to reproduce: \nWhat happened: ';
  link.href=document.querySelector('.support-email').getAttribute('href').split('?')[0]+'?subject='+encodeURIComponent('NightRev Rush · '+select.selectedOptions[0].text)+'&body='+encodeURIComponent(body);
 }
 select.addEventListener('change',compose);compose();
})();
