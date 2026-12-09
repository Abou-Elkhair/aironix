(() => {
 const ar=document.documentElement.lang==='ar', menu=document.querySelector('.menu'), nav=document.querySelector('.navlinks');
 menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu.click();menu.focus();}});
 const chips=[...document.querySelectorAll('.chip')];
 chips.forEach(chip=>chip.onclick=()=>{chips.forEach(c=>c.setAttribute('aria-pressed',String(c===chip)));document.querySelectorAll('[data-group]').forEach(c=>c.hidden=chip.value!=='all'&&c.dataset.group!==chip.value);});
 const form=document.querySelector('.form');if(!form)return;
 const fields=['name','company','phone','item','notes'];
 let draft={};try{draft=JSON.parse(sessionStorage.getItem('aironix-request')||'{}')||{};}catch{}
 fields.forEach(k=>{if(typeof draft[k]==='string')form.elements[k].value=draft[k];});
 const item=new URLSearchParams(location.search).get('item');
 if(item&&[...form.elements.item.options].some(o=>o.value===item))form.elements.item.value=item;
 const language=document.querySelector('.lang');language.search=location.search;
 const panel=document.querySelector('#preview'),message=panel.querySelector('.review'),send=panel.querySelector('.send'),copy=panel.querySelector('.copy');
 function persist(){const data={};fields.forEach(k=>data[k]=form.elements[k].value);try{sessionStorage.setItem('aironix-request',JSON.stringify(data));}catch{}panel.hidden=true;}
 form.addEventListener('input',persist);form.addEventListener('change',persist);
 form.onsubmit=e=>{e.preventDefault();const val=k=>form.elements[k].value.trim();const product=form.elements.item.selectedOptions[0].text;
 const subject=val('item');
 const projectEnquiry=['zed','suez','bashteel','control-authority','bank','mivida','alamein-towers','madinaty'].includes(subject);
 const greeting=subject==='documents'?(ar?'أرغب في طلب مستند فني.':'I would like to request technical documentation.'):projectEnquiry?(ar?'لدي استفسار عن هذا المشروع.':'I have a question about this project.'):subject==='general'?(ar?'لدي استفسار لفريق AIRONIX.':'I have an enquiry for AIRONIX.'):(ar?'أرغب في عرض سعر.':'I would like a quote.');
 const txt=ar?[greeting,'الاسم: '+val('name'),'الشركة: '+val('company'),'الهاتف: '+val('phone'),'الطلب: '+product,val('notes')]:[greeting,'Name: '+val('name'),'Company: '+val('company'),'Phone: '+val('phone'),'Request: '+product,val('notes')];
 message.textContent=txt.filter(Boolean).join('\n');send.href='https://wa.me/201123686360?text='+encodeURIComponent(message.textContent);panel.hidden=false;panel.focus();};
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(message.textContent);copy.textContent=ar?'تم النسخ':'Copied';}catch{const selection=getSelection(),range=document.createRange();range.selectNodeContents(message);selection.removeAllRanges();selection.addRange(range);}};
})();
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 const reveal=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('waiting');reveal.unobserve(entry.target);}});});
 document.querySelectorAll('.heading,.card,.project-tile,.row,.split>article').forEach((el,i)=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal','waiting');el.style.setProperty('--delay',(i%3)*.045+'s');reveal.observe(el);}});
}
