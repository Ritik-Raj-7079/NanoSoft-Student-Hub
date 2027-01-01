/* StudyDesk shared navigation — mobile-first, accessible and page-aware. */
(function(){
  const path=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  const groups=[
    {label:'Academics',items:[
      {label:'Branches',href:'branches.html'},{label:'Semesters',href:'semesters.html'},
      {label:'Subjects',href:'subjects.html'},
      {label:'GTU Syllabus',soon:true}
    ]},
    {label:'Study Resources',items:[
      {label:'Study Notes',href:'notes.html'},
      {label:'Question Bank',href:'question-bank.html'},
      {label:'Question Paper Repository',soon:true},
      {label:'E-books',soon:true}
    ]},
    {label:'Learn',items:[
      {label:'Virtual Labs (VLabs)',soon:true},
      {label:'Tutorials',soon:true},{label:'Videos',soon:true}
    ]},
    {label:'About',items:[
      {label:'About Us',href:'index.html#why-studydesk'},
      {label:'Contact',soon:true}
    ]}
  ];
  const header=document.querySelector('header');
  if(!header)return;
  const isHome=path===''||path==='index.html';
  const link=(item)=>{
    if(item.soon)return '<span class="sd-nav-soon" aria-disabled="true">'+item.label+' <small>Coming soon</small></span>';
    const active=(item.href.split('#')[0]===path && item.href.split('#')[0]!=='' )?' aria-current="page"':'';
    return '<a href="'+item.href+'"'+active+'>'+item.label+'</a>';
  };
  const group=(g)=>'<details class="sd-nav-group"><summary>'+g.label+'</summary><div class="sd-nav-panel">'+g.items.map(link).join('')+'</div></details>';
  header.className='sd-global-header';
  header.innerHTML='<div class="sd-global-inner"><a class="sd-global-brand" href="index.html" aria-label="StudyDesk home"><img src="assets/studydesk-logo.svg" alt="StudyDesk"></a><button class="sd-global-menu" type="button" aria-expanded="false" aria-controls="sdGlobalNav"><span class="sd-menu-icon" aria-hidden="true">☰</span><span class="sd-menu-label">Menu</span></button><nav class="sd-global-nav" id="sdGlobalNav" aria-label="Main navigation"><a class="sd-nav-home" href="index.html"'+(isHome?' aria-current="page"':'')+'>Home</a>'+groups.map(group).join('')+'</nav><div class="sd-global-actions"><button class="sd-global-theme" type="button" aria-label="Switch to dark mode">☾</button><a class="sd-global-account" href="#" aria-disabled="true" title="Student accounts are planned for a later milestone">Account <small>Coming soon</small></a></div></div>';
  const root=document.documentElement;
  const saved=localStorage.getItem('studydesk-theme');
  if(saved==='dark'||saved==='light')root.dataset.theme=saved;
  const theme=header.querySelector('.sd-global-theme');
  const paint=()=>{const dark=root.dataset.theme==='dark';theme.textContent=dark?'☀':'☾';theme.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode')};
  paint();
  theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.setItem('studydesk-theme',root.dataset.theme);paint()});
  const menu=header.querySelector('.sd-global-menu'),nav=header.querySelector('.sd-global-nav');
  const dropdowns=[...nav.querySelectorAll('.sd-nav-group')];
  dropdowns.forEach(current=>current.addEventListener('toggle',()=>{
    if(current.open)dropdowns.forEach(other=>{if(other!==current)other.open=false});
  }));
  menu.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');menu.setAttribute('aria-expanded',String(open));menu.innerHTML=open?'<span class="sd-menu-icon" aria-hidden="true">✕</span><span class="sd-menu-label">Close</span>':'<span class="sd-menu-icon" aria-hidden="true">☰</span><span class="sd-menu-label">Menu</span>'});
  document.addEventListener('click',(e)=>{if(!header.contains(e.target)){nav.classList.remove('is-open');menu.setAttribute('aria-expanded','false');menu.innerHTML='<span class="sd-menu-icon" aria-hidden="true">☰</span><span class="sd-menu-label">Menu</span>'}});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('is-open');menu.setAttribute('aria-expanded','false');menu.innerHTML='☰ <span>Menu</span>'}));
})();