/* African Sky safari assistant: a small, rule-based helper in the bottom-right corner.
   It answers common questions from the facts below and hands anything else to a person
   on WhatsApp or email. No data leaves the page except when the guest taps those links. */
(function(){
  if (window.__asAssist) return; window.__asAssist = true;
  var WA = 'https://wa.me/27762095334', MAIL = 'mailto:reservations@africansky.travel';
  var SITE = (location.hostname.indexOf('africansky') > -1 || location.protocol.indexOf('http') === 0) ? '' : 'https://africansky.travel';
  var TOURS = SITE + '/african-sky-villas-tours-and-activities.html#activities';
  var A = [
    {k:['golf & safari','package','golf','golfing','course','zebula','legend','koro','elements','bela','shirt','flag','cap'],
     a:'Our <b>Bushveld Golf &amp; Safari Escape</b> is 5 nights in Bela Bela, Limpopo: 4 rounds (Zebula, Elements, Koro Creek and Legend), 3 guided game drives, every meal and bushveld braais. Every player also receives an <b>authentic South African flag golf shirt and cap</b>. <b>R50 000 per player.</b>',
     l:[['See the golf escape', SITE + '/golf/']]},
    {k:['safari','kruger','game drive','drive','big 5','big five','half','full day','private'],
     a:'Kruger safaris from Marloth Park, per person: <b>shared half day R1,500</b>, <b>shared full day R1,750</b>. Private vehicle: <b>half day R1,950</b>, <b>full day R2,150</b>. Pick-up is from 4:00am. The Kruger conservation fee is paid at the gate (R692 per international adult per day).',
     l:[['All safaris &amp; tours', TOURS]]},
    {k:['cruise','komati','river','fishing','boat'],
     a:'The <b>Komati River sunset cruise</b> with braai pack is <b>R995 per person</b>, about 3 hours from around 3pm. Tiger fishing can be arranged too.',
     l:[['River &amp; bush activities', TOURS]]},
    {k:['bike','e-bike','ebike','cycle'],
     a:'The <b>guided e-bike ride</b> in Marloth Park is <b>R800 per person</b>, including R149 insurance.',
     l:[['Book an activity', TOURS]]},
    {k:['where to stay','villa','marloth','stay','accommodation','room','sleep','beachside','cape town','big bay','thorn','zambia','victoria','falls','livingstone'],
     a:'Our stays: <b>African Sky Villas</b> in Marloth Park on the edge of the Kruger, the <b>Beachside Escape</b> at Big Bay, Cape Town, and <b>Thorn Tree House</b> on the Zambezi near Victoria Falls (US$125 to US$625 a night).',
     l:[['African Sky Villas', SITE + '/african-sky-villas-tours-and-activities.html'],['Beachside Escape', SITE + '/african-sky-beachside-escape.html'],['Thorn Tree House', SITE + '/thorntree.html']]},
    {g:1,k:['price','cost','rate','how much','pay','eft','card','deposit'],
     a:'Rates depend on dates and group size. We send a quotation, and payment is by EFT (card payments carry a 3.5% transaction fee). Tell us your dates and we will price it for you.',
     l:[]},
    {k:['where','location','address','direction','map','get there'],
     a:'African Sky Villas is at <b>2344 Koperkapel St, Marloth Park</b>, about 10 minutes from the Kruger\'s Crocodile Bridge gate.',
     l:[['Directions', 'https://www.google.com/maps/dir/?api=1&destination=-25.3387924,31.7786675']]},
    {k:['book','enquire','available','availability','dates','contact','human','person','call','whatsapp','email'],
     a:'A real person will help you with dates and availability. WhatsApp is quickest.',
     l:[]}
  ];
  var CHIPS = ['Golf &amp; safari package','Kruger safari prices','Where to stay','How do I book?'];

  var css = '.asa-btn{position:fixed;right:20px;bottom:20px;z-index:9000;display:flex;align-items:center;gap:12px;font-family:Manrope,-apple-system,Segoe UI,sans-serif}'
   +'.asa-tip{background:#1A1006;color:#FBF8F2;font-size:14px;font-weight:600;padding:10px 14px;border-radius:6px;box-shadow:0 8px 24px rgba(0,0,0,.25);white-space:nowrap}'
   +'.asa-fab{width:62px;height:62px;border-radius:50%;border:3px solid #C2984C;background:#FFFCF6;box-shadow:0 10px 28px rgba(26,16,6,.3);cursor:pointer;display:grid;place-items:center;padding:0}'
   +'.asa-fab svg{width:30px;height:30px;color:#1A1006}'
   +'.asa-fab:hover{transform:scale(1.05)}.asa-fab:focus-visible{outline:3px solid #C0462A;outline-offset:3px}'
   +'.asa-pan{position:fixed;right:20px;bottom:96px;z-index:9001;width:min(370px,calc(100vw - 32px));max-height:min(560px,calc(100vh - 130px));background:#FFFCF6;border:1px solid rgba(26,16,6,.14);border-radius:14px;box-shadow:0 24px 60px rgba(26,16,6,.3);display:none;flex-direction:column;overflow:hidden;font-family:Manrope,-apple-system,Segoe UI,sans-serif;color:#1A1006}'
   +'.asa-pan.on{display:flex}'
   +'.asa-hd{background:#1A1006;color:#FBF8F2;padding:14px 16px;display:flex;align-items:center;gap:12px}'
   +'.asa-hd b{font-family:Fraunces,Georgia,serif;font-weight:500;font-size:17px;display:block}.asa-hd small{color:#E8C98A;font-size:11.5px;letter-spacing:.08em}'
   +'.asa-x{margin-left:auto;background:none;border:0;color:#FBF8F2;font-size:24px;line-height:1;cursor:pointer;padding:4px 6px}'
   +'.asa-log{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#FBF8F2}'
   +'.asa-m{max-width:88%;padding:10px 13px;border-radius:12px;font-size:14px;line-height:1.5}'
   +'.asa-m.bot{background:#F3ECDC;align-self:flex-start;border-bottom-left-radius:3px}.asa-m.me{background:#1A1006;color:#FBF8F2;align-self:flex-end;border-bottom-right-radius:3px}'
   +'.asa-m a{display:inline-block;margin:8px 8px 0 0;color:#9A3A1F;font-weight:700;font-size:12.5px;text-decoration:underline}'
   +'.asa-chips{display:flex;flex-wrap:wrap;gap:6px;padding:10px 14px 0;background:#FFFCF6}'
   +'.asa-chip{border:1px solid #C2984C;background:#fff;color:#4a3a26;border-radius:20px;padding:6px 11px;font-size:12.5px;cursor:pointer;font-family:inherit}.asa-chip:hover{background:#F3ECDC}'
   +'.asa-f{display:flex;gap:8px;padding:10px 14px 12px;background:#FFFCF6}'
   +'.asa-f input{flex:1;border:1px solid rgba(26,16,6,.2);border-radius:8px;padding:10px 12px;font:inherit;font-size:14px;background:#fff;color:#1A1006}'
   +'.asa-f button{background:#C0462A;color:#fff;border:0;border-radius:8px;padding:0 14px;font-weight:700;cursor:pointer;font-family:inherit}'
   +'.asa-hand{display:flex;gap:8px;padding:0 14px 14px;background:#FFFCF6}.asa-hand a{flex:1;text-align:center;border-radius:8px;padding:9px;font-size:13px;font-weight:700;text-decoration:none}'
   +'.asa-hand .wa{background:#1f7a45;color:#fff}.asa-hand .em{border:1px solid #1A1006;color:#1A1006}'
   +'@media(max-width:600px){.asa-tip{display:none}.asa-btn{right:14px;bottom:14px}.asa-pan{right:16px;bottom:86px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v10H9l-5 4z"/><path d="M8 10h.01M12 10h.01M16 10h.01" stroke-width="2.6"/></svg>';
  var btn = document.createElement('div'); btn.className = 'asa-btn';
  btn.innerHTML = '<span class="asa-tip">Ask our safari assistant</span><button class="asa-fab" aria-label="Open the safari assistant" aria-expanded="false">' + ICON + '</button>';
  var pan = document.createElement('div'); pan.className = 'asa-pan'; pan.setAttribute('role','dialog'); pan.setAttribute('aria-label','Safari assistant');
  pan.innerHTML = '<div class="asa-hd">' + ICON.replace('<svg','<svg style="width:26px;height:26px;color:#E8C98A"') + '<div><b>Safari assistant</b><small>AFRICAN SKY COLLECTION</small></div><button class="asa-x" aria-label="Close">&times;</button></div>'
    + '<div class="asa-log" aria-live="polite"></div><div class="asa-chips"></div>'
    + '<form class="asa-f"><input type="text" placeholder="Ask about safaris, golf, stays..." aria-label="Your question"><button type="submit">Ask</button></form>'
    + '<div class="asa-hand"><a class="wa" href="' + WA + '" target="_blank" rel="noopener">WhatsApp us</a><a class="em" href="' + MAIL + '">Email us</a></div>';
  document.body.appendChild(btn); document.body.appendChild(pan);

  var log = pan.querySelector('.asa-log'), fab = btn.querySelector('.asa-fab'), inp = pan.querySelector('input');
  function say(html, who){ var d = document.createElement('div'); d.className = 'asa-m ' + (who || 'bot'); d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; }
  function esc(t){ return t.replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function answer(q){
    var t = q.toLowerCase(), best = null, score = 0;
    A.forEach(function(e){ var n = 0; e.k.forEach(function(k){ if (t.indexOf(k) > -1) n += k.length; }); if (e.g) n = n * 0.4; if (n > score){ score = n; best = e; } });
    if (!best) return 'Good question. A member of our team can answer that properly. Tap <b>WhatsApp us</b> below and we will reply personally.';
    return best.a + (best.l.length ? '<br>' + best.l.map(function(x){ return '<a href="' + x[1] + '"' + (x[1].indexOf('http') === 0 ? ' target="_blank" rel="noopener"' : '') + '>' + x[0] + ' &rsaquo;</a>'; }).join('') : '');
  }
  function ask(q){ if (!q.trim()) return; say(esc(q), 'me'); setTimeout(function(){ say(answer(q)); }, 350); }
  var chips = pan.querySelector('.asa-chips');
  CHIPS.forEach(function(c){ var b = document.createElement('button'); b.type = 'button'; b.className = 'asa-chip'; b.innerHTML = c; b.onclick = function(){ ask(b.textContent); }; chips.appendChild(b); });
  var greeted = false;
  function open(on){ pan.classList.toggle('on', on); fab.setAttribute('aria-expanded', on); btn.querySelector('.asa-tip').style.display = on ? 'none' : '';
    if (on && !greeted){ greeted = true; say('Hello! I can help with our safaris, the golf &amp; safari escape and where to stay. What would you like to know?'); }
    if (on) setTimeout(function(){ inp.focus(); }, 50); }
  fab.onclick = function(){ open(!pan.classList.contains('on')); };
  pan.querySelector('.asa-x').onclick = function(){ open(false); fab.focus(); };
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && pan.classList.contains('on')){ open(false); fab.focus(); } });
  pan.querySelector('form').onsubmit = function(e){ e.preventDefault(); ask(inp.value); inp.value = ''; };
})();
