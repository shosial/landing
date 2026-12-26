/* the end of every guide: three personal questions. Nothing is saved or counted; the button opens WhatsApp with the text, and the reader sends it there. */
(()=>{const box=document.getElementById('extras'),main=document.querySelector('main');if(!box)return;
const guide=(document.querySelector('meta[property="og:title"]')||{}).content||document.title;
const Q=[['מה קרה ביום שהחלטתם לפנות?','לעסק, אליי, או סתם להתחיל'],['מה אתם עושים היום שלא עשיתם לפני?','גם דבר קטן נחשב'],['איך הייתם מספרים עליי לחבר?','במילים שלכם, כמו בהודעה']];
const c=document.createElement('form');c.id='si-story';c.className='card';
c.innerHTML='<h3>שלוש שאלות לסיום</h3><p>אפשר לענות גם רק על אחת.</p>'+Q.map((q,i)=>`<label class="f" for="st-${i}">${q[0]}</label><textarea class="in" id="st-${i}" rows="2" placeholder="${q[1]}"></textarea>`).join('')+
'<label class="task"><input type="checkbox" id="st-ok"><span>אפשר לפרסם את התשובות שלי, בלי השם שלי</span></label><button class="btn quiet">לשלוח לי בוואטסאפ</button><p class="mute" role="status">התשובות לא נשמרות כאן. שום דבר לא נשלח עד שלוחצים על שליחה בוואטסאפ.</p>';
c.onsubmit=e=>{e.preventDefault();const a=Q.map((q,i)=>[q[0],c.querySelector('#st-'+i).value.trim()]).filter(x=>x[1]),out=c.querySelector('[role=status]');
 if(!a.length){out.textContent='קודם עונים על שאלה אחת לפחות.';c.querySelector('#st-0').focus();return}
 out.textContent='הוואטסאפ נפתח עם ההודעה. שולחים משם.';
 const t=['היי שיריאל, סיימתי את המדריך "'+guide+'".',...a.map(x=>x.join('\n')),c.querySelector('#st-ok').checked?'אפשר לפרסם את התשובות שלי, בלי השם שלי.':'התשובות רק בשבילך, לא לפרסום.'].join('\n\n');
 window.open('https://wa.me/972502411710?text='+encodeURIComponent(t),'_blank','noopener')};
const next=box.querySelector('a.next');next?(next.closest('.card')||next).before(c):box.append(c);
})();
