/* Shared by the preview and the real site */
function campbellsSpecial(day){
  // Days when the hours may be different. "day" is a Houston calendar day held as a UTC date.
  var m=day.getUTCMonth()+1,d=day.getUTCDate(),w=day.getUTCDay();
  if((m===1&&d===1)||(m===7&&d===4)||(m===12&&d===25)||(m===5&&w===1&&d>24)||(m===9&&w===1&&d<8)||(m===11&&w===4&&d>21&&d<29)){ return 'holiday'; }
  if((m===12&&(d===24||d===31))||(m===11&&w===5&&d>22&&d<30)){ return 'near'; }
  // A weekend holiday is often taken on the Friday before or the Monday after
  if((w===1&&((m===7&&d===5)||(m===12&&d===26)||(m===1&&d===2)))||(w===5&&m===7&&d===3)){ return 'near'; }
  return '';
}
function campbellsStatus(now){
  // Houston time. When we can't be sure of the hours, we say to call.
  var p={}; new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',year:'numeric',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now).forEach(function(x){p[x.type]=x.value;});
  var today=new Date(Date.UTC(+p.year,p.month-1,+p.day)),w=today.getUTCDay(),t=(+p.hour)*60+(+p.minute),weekend=w===0||w===6;
  if(!weekend){
    var s=campbellsSpecial(today);
    if(s==='holiday'){ return 'Holiday today. Call to check our hours.'; }
    if(s==='near'){ return 'Holiday hours today. Call before you come.'; }
    if(t<570){ return 'Opens today at 9:30am.'; }
    if(t<1050){ return 'Open now until 5:30pm.'; }
  }
  var next=new Date(today); do{ next.setUTCDate(next.getUTCDate()+1); }while(next.getUTCDay()===0||next.getUTCDay()===6);
  var shut=weekend?'Closed today. ':'Closed now. ';
  if(campbellsSpecial(next)){ return shut+'Call to check holiday hours.'; }
  return shut+'Open '+(weekend||w===5?'Monday':'tomorrow')+' at 9:30am.';
}
function campbellsUI(root){
  try{ var s=campbellsStatus(new Date()), b=document.body; if(b&&b.getAttribute('data-clock')==='eastern'){ s=s.replace('9:30am','10:30am Eastern').replace('5:30pm','6:30pm Eastern'); } root.querySelectorAll('[data-status]').forEach(function(e){ e.textContent=s; e.hidden=false; }); }catch(err){}
  var box=root.querySelector('.find-box');
  if(box){
    box.hidden=false;
    var q=box.querySelector('input'), none=root.querySelector('.find-none');
    q.addEventListener('input',function(){
      // Skip small joining words, read "sugar-free" as two words, and match from the start of a word ("ed" is not "flavored").
      var skip={a:1,an:1,and:1,the:1,'for':1,my:1,of:1,to:1,'with':1,'in':1,or:1,medicine:1,medication:1};
      var words=q.value.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().split(' ').filter(function(x){ return x&&!skip[x]; });
      function has(t,x){ return (' '+t).indexOf(' '+x)>-1||(x.length>3&&x.slice(-1)==='s'&&(' '+t).indexOf(' '+x.slice(0,-1))>-1); }
      function show(all){
        var n=0;
        root.querySelectorAll('.fg').forEach(function(g){
          var any=false, name=g.querySelector('h3').textContent;
          g.querySelectorAll('li').forEach(function(li){
            var said=[].map.call(li.children,function(c){ return c.textContent; }).join(' ');
            var t=(name+' '+said+' '+li.getAttribute('data-k')).toLowerCase().replace(/[^a-z0-9]+/g,' ');
            var hit=!words.length||(all?words.every(function(x){ return has(t,x); }):words.some(function(x){ return x!=='free'&&has(t,x); }));
            li.hidden=!hit; if(hit){ any=true; n++; }
          });
          g.hidden=!any;
        });
        return n;
      }
      var n=show(true), near=false;
      if(!n&&words.length>1){ n=show(false); near=n>0; }
      none.textContent=!words.length?'':near?'No exact match. These are close, or call and ask a pharmacist.':n?n+(n===1?' match.':' matches.'):'No match here. Call and ask a pharmacist, because this list isn\u2019t everything.';
    });
  }
}
function campbellsMenus(doc){
  function closeAll(except){ doc.querySelectorAll('.top-menu[open],.nav-dd[open]').forEach(function(m){ if(m!==except){ m.removeAttribute('open'); } }); }
  doc.addEventListener('click',function(e){ var t=e.target, m=t.closest&&t.closest('.top-menu,.nav-dd'); closeAll(m&&!(t.closest('a'))?m:null); });
  doc.addEventListener('keydown',function(e){ if(e.key==='Escape'){ var o=doc.querySelector('.top-menu[open],.nav-dd[open]'); if(o){ o.removeAttribute('open'); o.querySelector('summary').focus(); } } });
}

var quickObs=null;
function quick(doc){
  var bar=doc.getElementById('quick'), actions=doc.querySelector('.hero-actions');
  if(quickObs){ quickObs.disconnect(); quickObs=null; }
  if(bar&&actions&&'IntersectionObserver' in window){ quickObs=new IntersectionObserver(function(en){ var e=en[0]; bar.classList.toggle('is-on',!e.isIntersecting&&e.boundingClientRect.top<0); }); quickObs.observe(actions); }
}

/* Home page: sections rise in once as you scroll to them. Skipped when the visitor asks for less motion, and for anything already on screen */
function reveal(doc){
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var els=doc.querySelectorAll('.xd-who .xd-label,.xd-who li,.xd-help .xd-label,.xd-help li');
  if(!els.length) return;
  var io=new IntersectionObserver(function(en){ var n=0; en.forEach(function(e){ if(!e.isIntersecting) return; e.target.style.setProperty('--d',(n++*0.12)+'s'); e.target.classList.add('in'); io.unobserve(e.target); }); },{rootMargin:'0px 0px -8% 0px'});
  Array.prototype.forEach.call(els,function(el){ if(el.getBoundingClientRect().top<window.innerHeight) return; el.classList.add('rv'); io.observe(el); });
}

document.documentElement.classList.add('js'); campbellsMenus(document); campbellsUI(document); quick(document); reveal(document);
