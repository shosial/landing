/* anonymous step counting. Add ?notrack=1 once to stop counting this device. */
(()=>{const H='https://script.google.com/macros/s/AKfycbzG2bmalkVYMAqKNaeYiybytN44YMxzVQjiBPnStu43s89GOz42APqdUrMf59SINJKK/exec';
const q=new URLSearchParams(location.search),g=location.pathname.split('/').filter(x=>x&&x!=='index.html').pop();
const ls=(k,v)=>{try{if(v!==undefined)localStorage.setItem(k,v);return localStorage.getItem(k)}catch(e){return null}};
if(q.has('notrack'))ls('si-off',q.get('notrack')==='0'?'':'1');
if(ls('si-off'))return;
const vid=ls('si-v')||ls('si-v',Math.random().toString(36).slice(2,10))||Math.random().toString(36).slice(2,10);
const source=q.get('from')||q.get('utm_source')||'',sent={};
function send(ev,step,label){const k='si-e-'+g+ev+(step??'');
 try{if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,1)}catch(e){if(sent[k])return}sent[k]=1;
 navigator.sendBeacon(H,new URLSearchParams({g,ev,step:step??'',label:(label||'').slice(0,60),vid,source}))}
if(g==='founders'){send('enter');document.getElementById('f').addEventListener('submit',()=>send('signup'));return}
send('enter');document.addEventListener('si-lead',()=>send('signup'));
const main=document.querySelector('main');if(!main)return;
['click','input'].forEach(t=>document.addEventListener(t,e=>{if(e.target.closest('main')&&e.target.closest('button,input,textarea,select'))send('start')},true));
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;
 if(a.href.includes('wa.me/972502411710'))send('whatsapp');else if(a.href.includes('instagram.com/shiriel_turgeman'))send('follow')},true);
const quizKey={quiz:'si-quiz','client-roadmap':'si-diagnosis'}[g];
if(quizKey){
 const look=()=>{let s=0;try{s=JSON.parse(ls(quizKey)).step||0}catch(e){}
  const m=document.querySelector('svg[aria-label^="תחנה"]');
  send('step',s+1,m?m.getAttribute('aria-label').split(': ')[1]:'');
  if(g==='quiz'?main.querySelector('[data-ev=result]'):s===8)send('result')};
 look();new MutationObserver(look).observe(main,{childList:true,subtree:true});
}else{
 const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){const n=x.target.nextElementSibling;send('step',+x.target.dataset.n,n&&n.textContent)}}));
 main.querySelectorAll('*').forEach(el=>{if(!el.children.length){const m=el.textContent.match(/^צעד (\d+) מתוך/);if(m){el.dataset.n=m[1];io.observe(el)}}});
 /* result = first real text copied */
 let last;document.addEventListener('click',e=>{last=e.target.closest('button')},true);
 const c=navigator.clipboard;if(c&&c.writeText){const w=c.writeText.bind(c);
  c.writeText=t=>{if(last&&(g==='message-guide'?/^m/.test(last.dataset.copy||''):last.id==='copyS'))send('result');return w(t)}}
}
document.body.insertAdjacentHTML('beforeend','<p style="text-align:center;font-size:12px;opacity:.55;padding:0 16px 20px">לשיפור המדריך נספרים באופן אנונימי הצעדים שנצפו, בלי שם ובלי מה שכתבתם.</p>');
})();
