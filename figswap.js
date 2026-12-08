/* 概略図の英語版切り替え：Google翻訳で日本語以外にしているときは *_en.svg に差し替える（2026-12-08） */
(function(){
  var RX=/(mu300_zumen|seats_[3-6])\.svg(\?.*)?$/;
  function translated(){
    var h=document.documentElement;
    if(/translated-(ltr|rtl)/.test(h.className||'')) return true;
    var m=document.cookie.match(/googtrans=\/[^\/]*\/([^;]+)/);
    if(m && m[1]!=='ja') return true;
    if(/translate\.goog|translate\.google/.test(location.hostname+' '+(document.referrer||''))) return true;
    var l=(h.getAttribute('lang')||'ja').toLowerCase();
    return l.indexOf('ja')!==0;
  }
  function apply(){
    var en=translated(), imgs=document.images;
    for(var i=0;i<imgs.length;i++){
      var im=imgs[i], s=im.getAttribute('src')||'';
      if(!im.dataset.jaSrc){ if(!RX.test(s)) continue; im.dataset.jaSrc=s; }
      var want= en ? im.dataset.jaSrc.replace(/\.svg(\?.*)?$/,'_en.svg') : im.dataset.jaSrc;
      if(s!==want) im.setAttribute('src',want);
    }
  }
  apply(); setInterval(apply,1000);
})();
