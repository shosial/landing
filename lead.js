/* one soft sign-up, shown after the first real result. Never blocks a guide; once sent, never asked again in any guide. */
(()=>{const H='https://script.google.com/macros/s/AKfycbzG2bmalkVYMAqKNaeYiybytN44YMxzVQjiBPnStu43s89GOz42APqdUrMf59SINJKK/exec';
const g=location.pathname.split('/').filter(x=>x&&x!=='index.html').pop(),main=document.querySelector('main');if(!main)return;
const get=(s,k)=>{try{return window[s].getItem(k)}catch(e){return null}},set=(s,k,v)=>{try{window[s].setItem(k,v)}catch(e){}};
const name=get('localStorage','si-lead');
if(name){const hide=()=>document.querySelectorAll('a[href*="founders/"]').forEach(a=>{const p=a.closest('p')||a;p.hidden=true});
 hide();new MutationObserver(hide).observe(document.body,{childList:true,subtree:true});
 const hi=document.createElement('p');hi.id='si-hi';hi.style.cssText='text-align:center;font-weight:700;margin:8px 16px';hi.textContent=name+', טוב לראות אותך שוב.';main.before(hi);return}
const box=document.createElement('form');box.id='si-lead';box.className='card';box.style.cssText='max-width:528px;margin-inline:auto';
box.innerHTML='<h3>קיבלתם תוצאה. רוצים לשמוע על מדריכים חדשים?</h3><p>משאירים פרטים פעם אחת, ומקבלים מדריכים חדשים ועדכון מייסדים כשהאפליקציה נפתחת. המדריכים פתוחים גם בלי זה.</p>'+
'<label class="f" for="l-name">שם</label><input class="in" id="l-name" name="name" required autocomplete="name">'+
'<label class="f" for="l-email">מייל</label><input class="in" id="l-email" name="email" type="email" required autocomplete="email" dir="ltr">'+
'<label class="f" for="l-phone">טלפון (לא חובה)</label><input class="in" id="l-phone" name="phone" type="tel" autocomplete="tel" dir="ltr">'+
'<label class="task"><input type="checkbox" required><span>אני מסכים/ה לקבל עדכונים במייל ובוואטסאפ. אפשר לבקש הסרה בכל רגע.</span></label>'+
'<button class="btn gold">לעדכן אותי</button><button type="button" class="btn quiet" data-no>לא עכשיו</button>'+
'<p style="font-size:12px;opacity:.65">הפרטים נשמרים אצל שיריאל תורג\'מן בגיליון של Google ומשמשים רק לעדכונים. להסרה או למחיקה: וואטסאפ <bdi dir="ltr" style="white-space:nowrap">050-241-1710</bdi>.</p>';
box.querySelector('[data-no]').onclick=()=>{set('sessionStorage','si-lead-no','1');box.remove()};
box.onsubmit=async e=>{e.preventDefault();const b=box.querySelector('.gold');b.disabled=true;const d=new URLSearchParams(new FormData(box));d.set('source','gate-'+g);d.set('page',location.href);
 try{await fetch(H,{method:'POST',mode:'no-cors',body:d});set('localStorage','si-lead',d.get('name').trim().slice(0,40));document.dispatchEvent(new Event('si-lead'));
  box.innerHTML='<h3></h3><p>הפרטים נשלחו. ממשיכים מאיפה שעצרתם.</p>';box.querySelector('h3').textContent=d.get('name').trim()+', תודה!'}
 catch(x){b.disabled=false;b.textContent='לא נשלח, לנסות שוב'}};
const off=()=>get('sessionStorage','si-lead-no')||(get('localStorage','si-lead')&&!box.isConnected);
if(g==='quiz'||g==='client-roadmap'){const f=()=>{if(main.querySelector('[data-ev=result]')){if(!box.isConnected&&!off())main.after(box)}else box.remove()};
 new MutationObserver(f).observe(main,{childList:true,subtree:true});f();return}
document.addEventListener('click',e=>{const b=e.target.closest('[data-copy="m1"],[data-copy="plan"],#copyS');if(!b)return;
 setTimeout(()=>{if(/הועתק|סימנתי/.test(b.textContent)&&!box.isConnected&&!off())b.closest('.card').after(box)},400)},true);
})();
