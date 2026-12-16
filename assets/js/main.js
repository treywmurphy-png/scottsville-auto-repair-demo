(function(){
  var f=document.getElementById('reqForm');
  if(!f) return;
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var v=function(n){return (f.elements[n].value||'').trim();};
    var msg=document.getElementById('formMsg');
    var missing=[];
    if(!v('name')) missing.push('name');
    if(!v('phone')) missing.push('phone');
    if(!v('vehicle')) missing.push('vehicle');
    if(!v('issue')) missing.push('issue');
    if(missing.length){
      msg.textContent='Please fill in: '+missing.join(', ')+'.';
      var first=f.elements[missing[0]==='vehicle'?'vehicle':missing[0]];
      if(first&&first.focus) first.focus();
      return;
    }
    var lines=['Service request from '+v('name'),'Phone: '+v('phone')];
    if(v('email')) lines.push('Email: '+v('email'));
    lines.push('Vehicle: '+v('vehicle')+(v('miles')?' ('+v('miles')+' miles)':''));
    lines.push('Service: '+(v('service')||'Not sure / please diagnose it'));
    lines.push('Issue: '+v('issue'));
    lines.push('Preferred day: '+(v('day')||'No preference'));
    lines.push('Time window: '+(v('time')||'Any time'));
    lines.push('Drop off or wait: '+(v('drop')||'Either is fine'));
    lines.push('Best way to reach me: '+v('contact'));
    var ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    window.location.href='sms:+12706182886'+(ios?'&':'?')+'body='+encodeURIComponent(lines.join('\n'));
    msg.textContent='Opening your messages app. If nothing opens, call (270) 618-2886.';
  });
})();
