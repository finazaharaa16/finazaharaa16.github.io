{
  const $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const mb=document.getElementById('menu'),links=document.getElementById('links');
  const menu=o=>{links.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};
  mb.addEventListener('click',()=>menu(!links.classList.contains('open')));links.addEventListener('click',()=>menu(false));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});document.addEventListener('click',e=>{if(!e.target.closest('.nav'))menu(false)});
  const caps={"award-present": "Presenting at a 2024 competition", "award-stage": "On stage at a 2024 competition", "award-win": "First place at Geodetic Expo 2024", "crossplot": "PEIL against Vp/Vs in each well, coloured by porosity and by PEIL", "drone": "Drone magnetic grid over satellite imagery", "ert": "Resistivity section and its geological interpretation", "gpr": "GPR profile beside the mapped site", "inversion": "Inverted P-impedance through three wells", "logs": "Target interval in wells FZ-3 and FZ-2: gamma ray, porosity, water saturation", "masw-line": "Set up the line", "masw-qc": "QC check", "masw-section": "Shear-wave velocity, 73 to 340 m/s, along a line of about 570 m", "masw-strike": "Strike and stack", "masw-team": "Move to the next point", "patuha-station": "Opening a station enclosure", "patuha-team": "The joint ITB and Geo Dipa team at Patuha", "peil-logs": "PEIL and porosity logs in wells FZ-2 and FZ-3", "picking": "P and S picks on three stations", "seg-training": "SEG Focus 1.0 software training", "seg-trivia": "Skill trivia series", "seismic": "Two picked horizons offset by three faults", "structure": "Time structure map with the main strike-slip fault", "terra-field": "Field trip, Sanghyang Heuleut", "terra-qgis": "QGIS training", "terra-sharing": "Thesis and intern sharing session", "terra-visit": "Company visit to PT Geo Dipa Energi", "thesis-variance": "Variance slice with the faults and well line", "variance": "Faults picked on a variance slice", "wadati": "Wadati diagram for one event, Vp/Vs 1.7565", "welltie": "Well-to-seismic tie: log, synthetic and inline"};
  // Figure viewer: each figure lists the images of its own set
  const dlg=document.getElementById('big'),im=dlg.querySelector('img'),cap=dlg.querySelector('p');let set=[],i=0;
  const show=()=>{im.src='assets/'+set[i]+'.jpg';im.alt=caps[set[i]]||'';const f=document.querySelector('img[src="assets/'+set[i]+'.jpg"]'),wide=f&&f.getAttribute('width')/f.getAttribute('height')>1.6;im.classList.toggle('w',!!wide);im.parentElement.scrollLeft=0;cap.textContent=im.alt+(set.length>1?' ('+(i+1)+' of '+set.length+')':'')};
  const go=d=>{i=(i+d+set.length)%set.length;show()};
  $$('.fig button').forEach(b=>b.addEventListener('click',()=>{set=b.dataset.set.split(' ');i=Math.max(0,set.findIndex(n=>b.querySelector('img').src.endsWith('/'+n+'.jpg')));$$('[data-d="-1"],[data-d="1"]',dlg).forEach(x=>x.hidden=set.length<2);show();dlg.showModal()}));
  $$('button',dlg).forEach(b=>b.addEventListener('click',()=>+b.dataset.d?go(+b.dataset.d):dlg.close()));
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
  const nav=$$('.nav nav a'),secs=nav.map(a=>document.getElementById(a.hash.slice(1)));
  const mark=()=>{let k=-1;secs.forEach((s,j)=>{if(s.getBoundingClientRect().top<innerHeight*.4)k=j});if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)k=secs.length-1;nav.forEach((a,j)=>a.classList.toggle('on',j===k))};
  addEventListener('scroll',mark,{passive:true});mark();
  const cp=document.getElementById('copy');cp.addEventListener('click',()=>navigator.clipboard.writeText('finazahara16@gmail.com').then(()=>{cp.textContent='Copied';setTimeout(()=>cp.textContent='Copy',1800)}).catch(()=>{cp.textContent='Select the address'}));
}
