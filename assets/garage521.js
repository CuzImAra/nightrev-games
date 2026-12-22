(()=>{
 const root=document.querySelector('.nr-fleet'),model=root.querySelector('select'),stage=root.querySelector('figure'),art=stage.querySelector('img');
 const refresh=()=>{
  const opt=model.selectedOptions[0];
  art.src='assets/garage521-'+opt.value+'.svg';
  art.alt=opt.text;
  stage.querySelector('strong').textContent=opt.text;
  stage.querySelector('small').textContent=opt.dataset.spec;
  stage.querySelector('b').textContent=String(model.selectedIndex+1).padStart(2,'0')+' / '+model.length;
 };
 function change(step){model.selectedIndex=(model.selectedIndex+step+model.length)%model.length;refresh()}
 model.addEventListener('change',refresh);
 root.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>change(Number(button.dataset.step))));
 let touch=null;
 stage.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
 stage.addEventListener('touchend',e=>{if(!touch)return;const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;touch=null;if(Math.abs(dx)>46&&Math.abs(dx)>Math.abs(dy)*1.6)change(dx<0?1:-1)},{passive:true});
 refresh();
 const select=document.querySelector('.nr-help select'),link=document.querySelector('[data-compose]');
 function compose(){
  const de=document.documentElement.lang==='de',bug=select.selectedIndex===0;
  let body=de?'Hallo NightRev Games,\n\n':'Hi NightRev Games,\n\n';
  if(bug)body+=de?'Spielversion und Gerät: \nSo tritt der Fehler auf: \nWas passiert ist: ':'Game version and device: \nSteps to reproduce: \nWhat happened: ';
  link.href=document.querySelector('.support-email').getAttribute('href').split('?')[0]+'?subject='+encodeURIComponent('NightRev Rush · '+select.selectedOptions[0].text)+'&body='+encodeURIComponent(body);
 }
 select.addEventListener('change',compose);compose();
})();
