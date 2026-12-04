(function(){
const C=window.CDCM_CONFIG||{};
const burger=document.querySelector('.burger'),menu=document.querySelector('.menu');
if(burger)burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
const els=[...document.querySelectorAll('[data-my]')];
els.forEach(e=>e.dataset.en=e.innerHTML);
const MSG={en:{closed:'Registration is not open yet. Please check back soon.',ok:'Thank you! We have received your registration.',err:'Something went wrong. Please try again later.',contact:'Contact details will be announced soon.'},my:{closed:'စာရင်းသွင်းခြင်းကို မဖွင့်သေးပါ။ မကြာမီ ပြန်လည်ကြည့်ရှုပါ။',ok:'ကျေးဇူးတင်ပါသည်။ သင့်စာရင်းသွင်းမှုကို လက်ခံရရှိပါပြီ။',err:'တစ်စုံတစ်ရာ မှားယွင်းသွားပါသည်။ နောက်မှ ပြန်ကြိုးစားပါ။',contact:'ဆက်သွယ်ရန် အချက်အလက်များကို မကြာမီ ကြေညာပါမည်။'}};
const L=()=>document.documentElement.lang==='my'?'my':'en';
const setYear=()=>{const s=document.getElementById('y');if(s)s.textContent=new Date().getFullYear()};
function setLang(l){document.documentElement.lang=l==='my'?'my':'en';els.forEach(e=>e.innerHTML=l==='my'?e.dataset.my:e.dataset.en);
 const b=document.querySelector('.lang');if(b)b.textContent=l==='my'?'EN':'မြန်မာ';localStorage.setItem('lang',l);setYear();document.querySelectorAll('[data-email]').forEach(e=>{if(!C.contactEmail)e.textContent=MSG[l].contact})}
const b=document.querySelector('.lang');if(b)b.addEventListener('click',()=>setLang(document.documentElement.lang==='my'?'en':'my'));
if(localStorage.getItem('lang')==='my')setLang('my');
document.querySelectorAll('[data-email]').forEach(e=>{if(C.contactEmail){e.innerHTML='<a href="mailto:'+C.contactEmail+'">'+C.contactEmail+'</a>'}else{e.textContent=MSG[L()].contact}});
document.querySelectorAll('[data-social]').forEach(e=>{const u=C[e.dataset.social+'Url'];if(u){e.href=u}else{e.style.display='none'}});
document.querySelectorAll('form[data-form]').forEach(f=>{f.addEventListener('submit',async ev=>{ev.preventDefault();
 const m=f.querySelector('.msg');if(f.querySelector('.hp input').value)return;
 if(!C.formEndpoint){m.className='msg err';m.textContent=MSG[L()].closed;return}
 const d=Object.fromEntries(new FormData(f).entries());d.form=f.dataset.form;d.submitted=new Date().toISOString();
 try{const r=await fetch(C.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)});
 if(!r.ok)throw 0;f.reset();m.className='msg ok';m.textContent=MSG[L()].ok}
 catch(e){m.className='msg err';m.textContent=MSG[L()].err}})});
})();