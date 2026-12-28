// Forms save to the shared lead service through /api/lead. If that ever fails,
// the visitor is offered a pre-filled email so nothing they typed is lost.
(function(){
  document.querySelectorAll('form[data-lead]').forEach(function(f){
    var note=f.querySelector('[role=status]'),btn=f.querySelector('button[type=submit]');
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(!f.reportValidity())return;
      var d={},lines=[];
      Array.prototype.forEach.call(f.elements,function(x){if(x.name){d[x.name]=x.value.trim();if(x.name!=='website'&&x.value)lines.push((x.getAttribute('data-label')||x.name)+': '+x.value.trim())}});
      btn.disabled=true;note.textContent='Sending…';
      fetch('/api/subscribe',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}).then(function(r){
        if(!r.ok)throw new Error(r.status);
        note.textContent=f.getAttribute('data-done');f.reset();
      }).catch(function(){
        note.textContent='';
        var a=document.createElement('a');a.href='mailto:'+f.getAttribute('data-mail')+'?subject='+encodeURIComponent(f.getAttribute('data-subject')||'Website')+'&body='+encodeURIComponent(lines.join('\n'));
        a.textContent='That did not go through. Email it to us instead.';a.style.textDecoration='underline';note.appendChild(a);
      }).then(function(){btn.disabled=false});
    });
  });
  // Filter chips and search
  var items=document.querySelectorAll('[data-item]');
  if(items.length){
    var cat='All',q='',chips=document.querySelectorAll('[data-chip]'),count=document.getElementById('count'),box=document.querySelector('[data-search]');
    var draw=function(){
      var n=0;items.forEach(function(i){var on=(cat==='All'||i.getAttribute('data-cat').split('|').indexOf(cat)>-1)&&(!q||i.getAttribute('data-item').indexOf(q)>-1);i.hidden=!on;if(on)n++});
      chips.forEach(function(c){var on=c.getAttribute('data-chip')===cat;c.setAttribute('aria-pressed',on);c.style.background=on?'#111113':'transparent';c.style.color=on?'#fff':'#111113'});
      if(count)count.textContent=n===0?'Nothing matches that. Try a shorter word.':n+(n===1?' result':' results');
    };
    chips.forEach(function(c){c.addEventListener('click',function(){cat=c.getAttribute('data-chip');draw()})});
    if(box){box.addEventListener('input',function(){q=box.value.trim().toLowerCase();draw()});
      box.addEventListener('keydown',function(e){if(e.key==='Enter'){var h=document.getElementById('tools');if(h)h.scrollIntoView()}});
      var p=new URLSearchParams(location.search).get('q');if(p){box.value=p;q=p.trim().toLowerCase()}}
    draw();
  }
  document.querySelectorAll('[data-title]').forEach(function(b){b.addEventListener('click',function(){var s=document.getElementById('pl-title');if(s)s.value=b.getAttribute('data-title')})});
})();
