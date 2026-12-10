const cities=[['Macau','🇲🇴','Macao SAR','MOP / HKD',14],['Shanghai','🇨🇳','China','CNY',0],['Taipei','🇹🇼','Taiwan','TWD',0],['Hong Kong','🇭🇰','Hong Kong SAR','HKD',0],['Manila','🇵🇭','Philippines','PHP',0],['Chengdu','🇨🇳','China','CNY',0],['Chongqing','🇨🇳','China','CNY',0],['Guangzhou','🇨🇳','China','CNY',0],['Singapore','🇸🇬','Singapore','SGD',11],['Ho Chi Minh City','🇻🇳','Vietnam','VND',0],['Seoul','🇰🇷','South Korea','KRW',0],['Bangkok','🇹🇭','Thailand','THB',0]];
const rawPlaces=[['MGM Cotai','Stay & leisure'],['The Londoner Macao','Stay & leisure'],['Wynn Palace','Stay & leisure'],["St. Lazarus’ Parish",'Landmark'],['Seng Cheong','Food & coffee'],['Grand Resort Deck','Stay & leisure'],['The Parisian','Stay & leisure'],["St. Dominic’s Church",'Landmark'],["Ruins of Saint Paul’s",'Landmark'],['Kun Iam Ecumenical Center','Landmark'],['A-Ma Temple','Landmark'],['Love Lane 7 Inn','Stay & leisure'],['Macau Tower','Landmark'],["Macau Fisherman’s Wharf",'Landmark'],['NG AH SIO Bak Kut Teh (Rangoon Road)','Food & coffee'],['Tan Si Chong Su Temple','Landmark'],['Sri Senpaga Vinayagar Temple','Landmark'],['June Coffee','Food & coffee'],['Fountain of Wealth','Landmark'],['Kuan Im Tng Temple (Joo Chiat)','Landmark'],['OxyCaffe','Food & coffee'],['The Hainan Story Chapter Two','Food & coffee'],['D9 Cakery','Food & coffee'],['Jewel Changi Airport','Stay & leisure'],['Merlion Park','Landmark']];
const places=rawPlaces.map(([name,type],id)=>({id,name,type,city:id<14?'Macau':'Singapore',who:id<14?'Visited by PuinoonBint':'Visited by Bint'}));
const $=id=>document.getElementById(id);
function macauStatus(){return Date.now()<Date.parse('2026-11-22T00:00:00+08:00')?'UPCOMING':'COMPLETED'}
let current='Hong Kong',filter='all';
const mapURL=(q,directions=false)=>`https://www.google.com/maps/${directions?'dir/?api=1&destination=':'search/?api=1&query='}${encodeURIComponent(q)}`;
const ext=(url,text)=>`<a href="${url}" target="_blank" rel="noopener">${text} <svg class="out-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" stroke-width="1.7"/></svg></a>`;
function renderCities(){}
function hongKongEvent() {
 const status = Date.now() < Date.parse('2027-01-10T00:00:00+08:00') ? 'UPCOMING' : 'PAST EVENT';
 return `<span class="status verified">${status} · FANMEETING</span><h3 style="margin-top:12px">The Final Clue: Love</h3>
 <p>PuinoonBint 1st Fanmeeting in Hong Kong</p><p><strong>Saturday 9 January 2027 · 18:30</strong><br>Hong Kong time (UTC+8)<br>Grand Ballroom, Regal Airport Hotel<br>富豪機場酒店宴會廳</p>
 <div class="ticket-tiers"><div>VIP<strong>HKD 1,888</strong></div><div>ZONE A<strong>HKD 1,388</strong></div><div>ZONE B<strong>HKD 988</strong></div></div>
 <p><strong>Tickets go on sale:</strong> 12 December 2026 at 12:00 noon (Hong Kong time, UTC+8) on UUTIX.</p>
 <div class="links">${ext('https://www.uutix.com','UUTIX ticketing platform')}${ext(mapURL('Regal Airport Hotel Hong Kong',true),'Venue directions')}${ext('hong-kong-announcement.jpeg?v=20261210','Ticketing announcement')}</div>
 <p class="fine">The UUTIX link opens the platform homepage. An event-specific booking link has not been supplied.</p>
 <details><summary><strong>Fan benefits by ticket tier</strong></summary>
 <ul><li><strong>VIP:</strong> 2:1 photo, 15-minute mini talk and personalised “To Sign” fansign &amp; talk (45 seconds).</li><li><strong>Zone A:</strong> 2:2 photo, 15-minute mini talk and fansign &amp; talk (20 seconds).</li><li><strong>Zone B:</strong> 2:6 photo and a pre-signed poster.</li><li><strong>All tiers:</strong> hi-touch send-off and a set of five selfie photocards.</li><li><strong>VIP and Zone A:</strong> a shared lucky draw for 10 fans to join the game on stage.</li></ul>
 <p><strong>Personalised signing:</strong> English names or nicknames only. The organiser recommends no more than 10 English characters.</p><p>Add-on benefits will be announced later.</p>
 <a href="hong-kong-benefits.jpeg" target="_blank" rel="noopener"><img src="hong-kong-benefits.jpeg" alt="Hong Kong fan benefits chart comparing VIP, Zone A and Zone B" loading="lazy" style="display:block;width:100%;height:auto;border-radius:12px"></a></details>
 <details><summary><strong>View the seating plan</strong></summary><p>VIP is closest to the stage, followed by Zone A and Zone B. Tap the plan to open the full image.</p><a href="hong-kong-seatmap.jpeg" target="_blank" rel="noopener"><img src="hong-kong-seatmap.jpeg" alt="Hong Kong seating plan with VIP front blocks, Zone A middle blocks and Zone B rear blocks" loading="lazy" style="display:block;width:100%;height:auto;border-radius:12px"></a></details>
 <details><summary><strong>View the event poster</strong></summary><img src="hong-kong-event.jpeg?v=20261210" alt="The Final Clue: Love, PuinoonBint first fanmeeting in Hong Kong on 9 January 2027" loading="lazy" style="display:block;width:100%;height:auto;border-radius:12px"></details>
 <p class="fine">Source: supplied NBB_Official announcement, seating plan and fan benefits poster. Updated 10 December 2026. Check the ticketing platform for availability, fees and full terms.</p>`;
}
function shanghaiEvent() {
 return `<span class="status">POSTPONED · NEW DATE TBA</span><h3 style="margin-top:12px">Same Hour · PuinoonBint</h3>
 <div class="alert"><strong>The event originally scheduled for 19 December 2026 has been postponed.</strong><p>Renne Media cites force majeure circumstances. A new date and location will be announced once confirmed.</p></div>
 <h4>Automatic full refunds</h4><p>According to the organiser, all purchasers of Same Hour event packages will receive a full refund through their original purchase channel. <strong>No action is required.</strong> Refunds are expected within <strong>seven working days</strong>.</p><p>For questions about your refund, contact customer service on the official platform where you purchased your package.</p>
 <div class="links">${ext('shanghai-postponement.jpeg','Read the organiser’s postponement notice')}</div>
 <p class="fine">Updated 6 December 2026 from the supplied Renne Media notice. The former date, prices and packages are no longer presented as current booking information.</p>`;
}

function singaporeEvent() {
 const status = Date.now() < Date.parse('2027-01-31T00:00:00+08:00') ? 'UPCOMING' : 'PAST EVENT';
 return `<span class="status verified">${status} · FANMEETING</span>
 <h3 style="margin-top:12px">Love Declassified · 1st Fanmeet in Singapore</h3>
 <p><strong>Saturday 30 January 2027 · 16:00 (UTC+8)</strong><br>GVmax, VivoCity, Singapore<br><strong>R18: ages 18 and above only.</strong></p>
 <div class="ticket-tiers"><div>VVIP · SOULMATES<strong>SGD 418</strong></div><div>VIP · LOVERS<strong>SGD 298</strong></div><div>CAT 1 · FLAMES<strong>SGD 198</strong></div><div>WHEELCHAIR BERTH<strong>SGD 108</strong></div></div>
 <p class="fine">Advertised ticket prices. Check Ticketmelon for booking fees, availability and sale information.</p>
 <div class="links">${ext('https://www.ticketmelon.com/freeplay/PuinoonBintFMSG','Tickets & full terms')}${ext(mapURL('Golden Village VivoCity Singapore',true),'Venue directions')}</div>
 <details><summary><strong>Compare fan benefits</strong></summary>
 <ul><li><strong>Soulmates:</strong> soundcheck, 2:1 group photo, signed poster and hi-touch for all.</li><li><strong>Lovers:</strong> soundcheck, 2:4 group photo and hi-touch for all; signed posters for 120 randomly selected fans.</li><li><strong>Flames:</strong> 2:8 group photo and hi-touch for all; signed posters for 80 randomly selected fans.</li><li><strong>All four categories:</strong> exclusive postcard, ticket stub and official poster.</li><li><strong>Signed Polaroids:</strong> 50 randomly selected recipients across Soulmates, Lovers and Flames.</li></ul>
 <p>Photo ratios indicate two artistes with one, four or eight fans. Wheelchair berth tickets do not include soundcheck, group photos, signed items or hi-touch in the supplied benefits chart.</p>
 <p><strong>Destined Encounters:</strong> four randomly selected winners will play a game with the artistes on stage.</p></details>
 <details><summary><strong>Private 30-second fansign top-up · SGD 128</strong></summary>
 <p>Limited slots. Sales open <strong>9 January 2027 at 12:00 noon (Singapore time)</strong>. Exclusively for Soulmates and Lovers ticket holders who complete their admission ticket purchase by <strong>8 January 2027 at 12:00 noon</strong>.</p><p>One top-up per person. Face-to-face gifting is allowed. The organiser will announce further details.</p></details>
 <details><summary><strong>View seating plan & official posters</strong></summary>
 <p>${ext('singapore-seatmap.jpeg?v=20261204-love','Open seating plan')}${ext('singapore-benefits.jpeg?v=20261204-love','Open fan benefits')}${ext('singapore-event.jpeg?v=20261204-love','Open event poster')}</p>
 <img src="singapore-seatmap.jpeg?v=20261204-love" alt="Singapore seating plan: VVIP near the stage, VIP behind and to the sides, CAT 1 at the rear and wheelchair berth at the rear right" loading="lazy" style="display:block;width:100%;height:auto;border-radius:12px"></details>
 <p class="fine">Organised by FreePlay. Details transcribed from the supplied event, seating and fan benefits announcements on 4 December 2026. Confirm final terms with the organiser before booking.</p>`;
}
function renderGuide(){const c=cities.find(c=>c[0]===current),mac=current==='Macau';$('cityGuide').innerHTML=`<div><p class="eyebrow">DESTINATION NOTES / ${c[2].toUpperCase()}</p><h2>${c[1]} ${current}</h2><p>${mac?'The Macau fanmeeting has concluded. Explore 14 places visited by PuinoonBint and revisit this tour stop.':current==='Singapore'?'Follow Bint’s footsteps through 11 public places, from coffee stops to temples and waterfront views.':current==='Shanghai'?'Same Hour has been postponed. A replacement date and location are awaiting announcement; see the refund information below.':current==='Hong Kong'?'The Final Clue: Love brings PuinoonBint to Hong Kong on 9 January 2027. Explore ticket prices, fan benefits and the seating plan below.':'A destination on the shared tour announcement. Event details will appear here when confirmed.'}</p><p><strong>Local currency:</strong> ${c[3]}</p><div class="links">${ext(mapURL(current),'City map')}${ext('https://www.google.com/travel/flights?q='+encodeURIComponent('Flights to '+current),'Find flights')}${ext('https://www.google.com/travel/hotels?q='+encodeURIComponent(current),'Compare stays')}${c[4]?`<a href="#places" id="viewCityPlaces">See ${c[4]} visited places ↓</a>`:''}</div><p class="fine">Travel links open searches, not confirmed prices or bookings. Compare live quotes in the provider’s currency.</p></div><div>${mac?`<span class="status verified">${macauStatus()} · FANMEETING</span><h3 style="margin-top:12px">Case of Fate · 1st Fanmeet</h3><p><strong>21 November 2026 · 18:00 (UTC+8)</strong><br>4F Theatre, Macau Tower Convention & Entertainment Centre</p><div class="ticket-tiers"><div>ADMISSION<strong>HKD 988</strong></div><div>ADMISSION<strong>HKD 1,388</strong></div><div>ADMISSION<strong>HKD 1,888</strong></div></div><p>Plus HKD 12 platform fee per ticket. Ticket availability and benefits must be checked with the organiser.</p><div class="links">${ext('https://www.uutix.com/detail?pId=4017','Tickets & full terms')}${ext('https://x.com/Isolare_ent','Organiser updates')}${ext('https://calendar.google.com/calendar/render?action=TEMPLATE&text=PuinoonBint%20Case%20of%20Fate%20Macau&dates=20261121T180000/20261121T180000&ctz=Asia%2FMacau&location=Macau%20Tower%204F%20Theatre&details=Start%2018%3A00%20local.%20End%20time%20not%20announced.%20Verify%20at%20https%3A%2F%2Fwww.uutix.com%2Fdetail%3FpId%3D4017','Add start to calendar')}</div><p class="fine">Source: UUTIX · checked 17 November 2026. Calendar marks the start only; end time is unconfirmed.</p><div class="alert"><strong>Planning a postcard moment?</strong><br>Le Jardin, the garden opposite the Parisian seen in the supplied photo, is listed as closed 19 Nov–2 Dec 2026. ${ext('https://www.parisianmacao.com/amenities/le-jardin.html','Check closure notice')}</div>`:current==='Hong Kong'?hongKongEvent():current==='Shanghai'?shanghaiEvent():current==='Singapore'?singaporeEvent():`<h3>${current==='Bangkok'?'Bangkok Fancon':'Fanmeeting details'}</h3><p>Date, time, venue and ticket prices are awaiting verification. No tickets are linked until an event-specific sales page is verified.</p><div class="links">${ext('https://x.com/starhunter_ent','Star Hunter updates')}${ext('https://bintsireethorn-schedule.vercel.app/','Bint’s fan schedule')}</div><p class="fine">Listed in the shared tour announcement. </p>${c[4]?'':`<p>Visited places have not yet been added for this city. This does not mean they have never visited.</p>`}`}</div>`;const link=$('viewCityPlaces');if(link)link.onclick=()=>{$('placeCity').value=current;$('placeType').value='all';$('placeSearch').value='';renderPlaces()}}
function priceInfo(p){if(p.name==='The Parisian')return 'Tower decks: MOP 20 (L6/7) or MOP 98 (L37). Separate attraction admission.';if(p.type==='Food & coffee')return 'Menu prices vary · check current menu';if(p.type==='Stay & leisure')return 'Room / activity prices vary · check live quotes';return 'Admission price not verified · check before visiting'}
function renderPlaces(){const shown=places.filter(p=>($('placeCity').value==='all'||p.city===$('placeCity').value)&&($('placeType').value==='all'||p.type===$('placeType').value)&&p.name.toLowerCase().includes($('placeSearch').value.toLowerCase()));$('placeCount').textContent=shown.length+' places to explore';$('placeGrid').innerHTML=shown.length?shown.map(p=>`<article class="place-card">${placePhoto(p)}<div class="place-top"><span class="place-icon">${p.type==='Food & coffee'?'♧':p.type==='Landmark'?'⌖':'⌂'}</span></div><h3>${p.name}</h3><p>${p.city} · ${p.type}<br>${p.who}</p><div class="price">${priceInfo(p)}${p.name==='St. Dominic’s Church'?'<br><strong>Maps listed temporarily closed on 17 Nov. Check before travelling.</strong>':''}</div><div class="place-links">${ext(mapURL(p.name+' '+p.city),'Photos & place details')}${ext(mapURL(p.name+' '+p.city,true),'Directions')}${p.name==='The Parisian'?ext('https://www.parisianmacao.com/amenities/eiffel-tower.html','Official prices'):''}</div></article>`).join(''):'<p class="no-results">No places match these filters. Try another city or experience.</p>'}
['placeSearch','placeCity','placeType'].forEach(id=>$(id).addEventListener(id==='placeSearch'?'input':'change',renderPlaces));
const geo=[['Macau',113.54,22.20,-84,40],['Shanghai',121.47,31.23,26,-15],['Taipei',121.56,25.03,28,10],['Hong Kong',114.17,22.31,64,35],['Manila',120.98,14.60,24,17],['Chengdu',104.07,30.57,-25,-22],['Chongqing',106.55,29.56,27,18],['Guangzhou',113.26,23.13,-75,-22],['Singapore',103.82,1.35,30,-12],['Ho Chi Minh City',106.63,10.82,-38,30],['Seoul',126.98,37.57,24,-18],['Bangkok',100.50,13.76,-35,-18]];
function xy(g){return [(g[1]-90)/47*900,(44-g[2])/44*760]}
let zoom=1;
function renderMap(){
 $('mapCity').value=current;
 $('mapPins').innerHTML=geo.map(g=>{const [x,y]=xy(g),selected=g[0]===current;return `<g class="map-pin ${selected?'chosen':''}" role="button" tabindex="0" aria-label="Explore ${g[0]}" aria-pressed="${selected}" data-pin="${g[0]}"><title>${g[0]}: open city summary</title><circle class="hit" cx="${x}" cy="${y}" r="21"/><line x1="${x}" y1="${y}" x2="${x+g[3]}" y2="${y+g[4]}"/><circle class="halo" cx="${x}" cy="${y}" r="15"/><circle class="dot" cx="${x}" cy="${y}" r="7"/><text x="${x+g[3]}" y="${y+g[4]}" text-anchor="${g[3]<0?'end':'start'}">${g[0]}</text></g>`}).join('');
 document.querySelectorAll('[data-pin]').forEach(pin=>{pin.onclick=()=>selectMapCity(pin.dataset.pin);pin.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectMapCity(pin.dataset.pin)}}});
 const c=cities.find(c=>c[0]===current),mac=current==='Macau';
 $('mapDetail').innerHTML=`<p class="eyebrow">SELECTED DESTINATION</p><span class="map-flag">${c[1]}</span><h3>${current}</h3><p>${current==='Hong Kong'?'Upcoming · 9 January 2027, 18:30 · The Final Clue: Love.':current==='Shanghai'?'Postponed · new date and location TBA.':c[4]?c[4]+' visited places to explore.':'Visited places coming soon.'}</p><a class="button dark" href="#cityGuide">View event & travel details</a>`;
}
function selectMapCity(city){current=city;renderCities();renderGuide();renderMap();if(zoom>1)applyZoom()}
function applyZoom(){const g=geo.find(g=>g[0]===current),[x,y]=xy(g);const w=900/zoom,h=760/zoom;const left=Math.max(0,Math.min(900-w,x-w/2)),top=Math.max(0,Math.min(760-h,y-h/2));$('asiaMap').setAttribute('viewBox',`${left} ${top} ${w} ${h}`);$('zoomIn').disabled=zoom>=3;$('zoomOut').disabled=zoom<=1}
$('mapCity').innerHTML=cities.map(c=>`<option value="${c[0]}">${c[1]} ${c[0]}</option>`).join('');$('mapCity').onchange=()=>selectMapCity($('mapCity').value);$('zoomIn').onclick=()=>{zoom=Math.min(3,zoom+.5);applyZoom()};$('zoomOut').onclick=()=>{zoom=Math.max(1,zoom-.5);applyZoom()};$('resetMap').onclick=()=>{zoom=1;applyZoom()};
renderCities();renderGuide();renderPlaces();renderMap();applyZoom();

function escapePhotoText(t){return String(t||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function placePhoto(p){const photo=placePhotos[p.id];return photo?`<figure class="place-photo"><a href="${photo.source}" target="_blank" rel="noopener" aria-label="Photo source for ${escapePhotoText(p.name)}"><img src="${photo.file}" alt="${escapePhotoText(photo.alt)}" loading="lazy" width="700" height="440"></a><figcaption><span>Place reference photo</span><a href="${photo.source}" target="_blank" rel="noopener">${escapePhotoText(photo.author)}</a>${photo.licenseUrl?`<a href="${photo.licenseUrl}" target="_blank" rel="noopener">${escapePhotoText(photo.license)}</a>`:`<span>${escapePhotoText(photo.license)}</span>`}</figcaption></figure>`:`<div class="photo-unavailable"><span>${p.type==='Food & coffee'?'☕':'⌖'}</span><strong>${p.city}</strong><a href="${mapURL(p.name+' '+p.city)}" target="_blank" rel="noopener">View photos on Google Maps ↗</a></div>`}
// Keep browser refreshes at the top of the selected tab.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
function pageForHash(hash) { return hash === '#places' ? 'places' : hash === '#giveaway' ? 'giveaway' : 'tour'; }
function topOfPage() { window.scrollTo({top:0,left:0,behavior:'instant'}); }
function showPage(scrollToSection = true) {
  const hash = location.hash;
  const page = pageForHash(hash);
  document.querySelectorAll('[data-page]').forEach(el => el.hidden = el.dataset.page !== page);
  document.querySelectorAll('header nav a').forEach(a => {
    const active = (page === 'tour' && a.hash === '#tourMap') || a.hash === '#' + page;
    if (active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  const target = hash ? document.getElementById(hash.slice(1)) : null;
  if (scrollToSection && target && !target.hidden) requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
}
window.addEventListener('hashchange', () => showPage(true));
document.querySelectorAll('header nav a, header > .brand').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    history.pushState(null, '', link.hash || location.pathname + location.search);
    showPage(false);
    topOfPage();
  });
});
// Handle section links explicitly, including repeat clicks on the current hash.
// Delegation also covers links created when a map city is selected.
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href^="#"]');
  if (!link || !link.hash || link.target === '_blank') return;
  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;
  event.preventDefault();
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  showPage(true);
});
window.addEventListener('popstate', () => { showPage(false); topOfPage(); });
showPage(false);
topOfPage();
window.addEventListener('load', topOfPage, {once:true});
window.addEventListener('pageshow', topOfPage);

 document.querySelectorAll('[data-tour-city]').forEach(button => button.addEventListener('click', () => { selectMapCity(button.dataset.tourCity); history.pushState(null, '', '#cityGuide'); showPage(true); }));
