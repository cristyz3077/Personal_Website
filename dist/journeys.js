// Add cities here. Replace sample photo URLs with assets/photos/your-photo.jpg.
const journeyDestinations = [
  {id:'nyc', name:'New York City', code:'NYP', color:'#beb5ce', photos:[
    {src:'assets/photos/nyc-brooklyn-bridge.jpg', caption:'Brooklyn Bridge', alt:'Brooklyn Bridge spanning the East River in front of the Lower Manhattan skyline', sample:false},
    {src:'assets/photos/nyc-hudson-yard-mall-christmas.jpg', caption:'Hudson Yard Mall (Christmas Edition)', alt:'Golden Christmas lights and garlands lining the balconies and escalators at Hudson Yards', sample:false},
    {src:'assets/photos/nyc-night-view.jpg', caption:'New York Night View', alt:'Lower Manhattan skyline illuminated across the East River at night', sample:false},
    {src:'assets/photos/nyc-random-snow-street-view.jpg', caption:'Random Snow Street View', alt:'Snow falling over a city intersection with illuminated storefronts and wet crosswalks', sample:false},
    {src:'assets/photos/nyc-washington-square-park.jpg', caption:'Washington Square Park', alt:'The illuminated Washington Square Arch with a trail of streetlights behind it', sample:false},
    {src:'assets/photos/nyc-world-trade-center.jpg', caption:'World Trade Center', alt:'People crossing the concourse beneath the white ribs of the World Trade Center Oculus', sample:false}]},
  {id:'boston', name:'Boston', subtitle:'Brick lanes & harbor days', code:'BOS', color:'#b6c8ac', photos:[
    {src:'assets/photos/boston-newbury-street.jpg', caption:'Newbury Street', alt:'Newbury Street in Boston with autumn leaves and brick storefronts', sample:false},
    {src:'assets/photos/boston-quincy-market.jpg', caption:'Quincy Market', alt:'Quincy Market in Boston with hanging lights beneath its domed ceiling', sample:false},
    {src:'assets/photos/boston-public-library-staircase.jpg', caption:'Boston Public Library', alt:'Marble arches, murals, and hanging lamps inside Boston Public Library', sample:false},
    {src:'assets/photos/boston-public-library-reading-room.jpg', caption:'Boston Public Library', alt:'Bookshelves and study desks in a Boston Public Library reading room', sample:false},
    {src:'assets/photos/boston-fort-point-channel.jpg', caption:"Boston's Fort Point Channel", alt:'Bridge and waterfront buildings along Fort Point Channel in Boston', sample:false},
    {src:'assets/photos/boston-night-view.jpg', caption:'Boston Night View', alt:'Boston waterfront buildings illuminated at night with colorful reflections on the water', sample:false}]},
  {id:'orlando', name:'Orlando', code:'ORL', color:'#d8c5a5', photos:[]},
  {id:'miami', name:'Miami', code:'MIA', color:'#b3d4cf', photos:[]},
  {id:'bahamas', name:'Bahamas', code:'BHS', color:'#a9cedb', photos:[]},
  {id:'london', name:'London', code:'LON', color:'#d4b8bc', photos:[]},
  {id:'finland', name:'Finland', code:'FIN', color:'#c2d0df', photos:[]}
];
const journeysPage = `<section class="lj" aria-label="Little Journeys"><div class="lj-top"><span>LITTLE JOURNEYS <span aria-hidden="true">✧</span></span><span>a pocket-sized escape</span></div><div id="lj-stage"></div><footer class="lj-footer"><span>Collected moments. Scenic detours.</span><span>Take your time here ♡</span></footer></section>`;
function journeyWoodland() {
  return `<div class="lj-woodland" aria-hidden="true"><div class="lj-woodland-art"></div><div class="lj-woodland-shade"></div><div class="lj-fireflies">${Array.from({length:24},(_,i)=>`<i style="--x:${5+(i*37)%90}%;--y:${24+(i*23)%65}%;--delay:-${i*1.7}s;--duration:${7+i%6}s"></i>`).join('')}</div><div class="lj-path-sign">Little Journeys<small>the scenic route</small></div></div>`;
}
function journeyLandscape() {
  // Matching mirrored pairs avoid a visible seam without duplicating image downloads.
  const painting = '<div class="lj-painted-forest">' + Array.from({length:4},()=>'<div class="lj-painted-panel"></div>').join('') + '</div>';
  const tile = (body, cls, duration) => `<div class="lj-world-layer ${cls}" style="--travel-time:${duration}s"><svg viewBox="0 0 2400 600" preserveAspectRatio="none"><g>${body}</g><g transform="translate(1200)">${body}</g></svg></div>`;
  const distant = Array.from({length:15},(_,i)=>`<path d="M${i*87} 0q25 250-4 460h${12+i%4*4}q-17-250 10-460Z" fill="#d0efe0" opacity=".045"/>`).join('');
  const ferns = Array.from({length:14},(_,i)=>{
    const x=25+i*87, y=608, h=35+i*31%85;
    const leaves=Array.from({length:7},(_,j)=>`<path d="M${x+j*2} ${y-j*h/9}q-${10+j*2}-${4+j} -${17+j*2}-${12+j*2}q${14+j} 0 ${17+j*2} ${12+j*2}q${10+j*2}-${10+j*2} ${22+j*2}-${9+j*2}q-${5+j*2} ${14+j} -${22+j*2} ${9+j*2}"/>`).join('');
    return `<g fill="${i%2?'#164e43':'#254f3c'}"><path d="M${x} ${y}q18-${h/2} 12-${h}" fill="none" stroke="#547c59" stroke-width="2"/>${leaves}</g>`;
  }).join('');
  const sleepers=Array.from({length:60},(_,i)=>`<path d="M${i*20} 517l8 12" stroke="#455f50" stroke-width="4"/>`).join('');
  const track=`<path d="M0 520h1200" stroke="#607b5c" stroke-width="21"/>${sleepers}<path d="M0 512h1200m-1200 14h1200" stroke="#99ac83" stroke-width="2"/><path d="M0 511h1200" stroke="#d4d6a1" stroke-width="1"/>`;
  const wheels=()=>'<i class="lj-wheel"></i><i class="lj-wheel"></i>';
  return `<div class="lj-landscape lj-forest-world lj-painted-world" aria-hidden="true"><div class="lj-forest-sky"></div>${painting}${tile(distant,'lj-depth-distant',120)}<div class="lj-mist lj-mist-distant"></div><div class="lj-light-shafts"></div>${tile(track,'lj-depth-track',15)}<div class="lj-train"><div class="lj-car"><span></span><span></span><span></span>${wheels()}</div><div class="lj-car"><span></span><span></span><span></span>${wheels()}</div><div class="lj-engine"><span></span><b class="lj-boiler"></b><b class="lj-chimney"></b><i class="lj-steam"></i>${wheels()}<b class="lj-headlamp"></b></div></div><div class="lj-mist lj-mist-low"></div>${tile(ferns,'lj-depth-grass',14)}<div class="lj-canopy-shadow"></div><div class="lj-particles">${Array.from({length:27},(_,i)=>`<i class="${i%5===0?'lj-falling-leaf':'lj-mote'}" style="--x:${(i*73+13)%100}%;--y:${20+(i*31)%67}%;--delay:-${i*1.3}s;--duration:${6+i%7}s;--mote-size:${i%3+2}px"></i>`).join('')}</div><div class="lj-station-sign">Little Journeys<br><small>the scenic route</small></div><div class="lj-forest-vignette"></div></div>`;
}


function setupJourneys() {
  const root = document.querySelector('.lj');
  const stage = root.querySelector('#lj-stage');
  let city, timer, photoIndex = 0, lastPhotoButton, overlay;
  const clear = () => clearTimeout(timer);
  function station() {
    clear();
    stage.innerHTML = `<header class="lj-heading"><span class="lj-kicker">A LITTLE ESCAPE TO SOMEWHERE LOVELY</span><h1>Little Journeys<span>✧</span></h1><p>Where would you like to go?</p></header><div class="lj-station-view">${journeyWoodland()}<div class="lj-station-note">No rush. Just a little adventure.</div></div><div class="lj-booking"><div class="lj-booking-label"><span>CHOOSE YOUR NEXT STOP</span><span>Departure · New York City</span></div><div class="lj-destinations">${journeyDestinations.map((d,i)=>`<button class="lj-destination" data-city="${d.id}" style="--city-color:${d.color}"><span class="lj-route-number">0${i+1}</span><span><strong>${d.name}</strong></span><span class="lj-arrow" aria-hidden="true">↗</span></button>`).join('')}</div><p class="lj-small">A few memories, a little adventure, somewhere new.</p></div>`;
  }
  function ticket() {
    clear();
    if (city.id === 'nyc') {
      stage.innerHTML = `<div class="lj-local-stage"><section class="lj-local-card" aria-labelledby="lj-local-title"><div class="lj-local-brand"><span>LITTLE JOURNEYS</span><span aria-hidden="true">&#10023;</span></div><div class="lj-local-copy"><svg class="lj-home-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21 24 8l19 13M10 18v23h28V18M19 41V28h10v13M34 9v6"/></svg><h1 id="lj-local-title">A Little Adventure at Home</h1><p>Just a local New Yorker showing you around. &#9825;</p></div><button class="lj-local-explore" data-action="arrive">Explore New York City <span aria-hidden="true">&rarr;</span></button></section><button class="lj-text-button" data-action="station">Back to destinations</button></div>`;
      stage.querySelector('[data-action="arrive"]').focus();
      return;
    }
    stage.innerHTML = `<div class="lj-ticket-stage"><span class="lj-kicker">ONE LITTLE ADVENTURE, COMING UP</span><div class="lj-ticket"><div class="lj-ticket-brand">LITTLE JOURNEYS <span>✧</span></div><p>YOUR TICKET TO A SLOWER DAY</p><div class="lj-ticket-route"><div><small>FROM</small><strong>New York City</strong><span>NYP</span></div><span aria-hidden="true">⟶</span><div><small>TO</small><strong>${city.name}</strong><span>${city.code}</span></div></div><div class="lj-ticket-bottom"><span>No. LJ–00${journeyDestinations.indexOf(city)+1}<br>ONE WAY · WINDOW SEAT</span><span class="lj-stamp">GOOD FOR<br>one little journey</span></div></div><p class="lj-small" role="status">Your window seat is ready. Click Travel to depart.</p><button class="lj-travel-button" data-action="ride">Travel &rarr;</button><button class="lj-text-button" data-action="station">Back to station</button></div>`;
    stage.querySelector('[data-action="ride"]').focus();
  }
  function ride() {
    clear();
    stage.innerHTML = `<header class="lj-heading"><span class="lj-kicker">THE SCENIC ROUTE · NYP → ${city.code}</span><h1>A little way to ${city.name}</h1><p>Watch the world drift by.</p></header><div class="lj-riding">${journeyLandscape()}</div><div class="lj-ride-bottom"><span role="status">Next stop: ${city.name} <span aria-hidden="true">✧</span></span><button class="lj-text-button" data-action="arrive">Skip to the memories →</button></div><div class="lj-progress"></div>`;
    timer=setTimeout(()=>{if(root.isConnected) arrive()},window.matchMedia('(prefers-reduced-motion: reduce)').matches?700:5600);
  }
  function arrive() {
    clear();
    const albumContents = city.photos.length ? `<p>A few little moments, tucked away.</p>${city.photos.some(p=>p.sample)?'<p class="lj-sample-note">Sample album &middot; personal photographs coming soon</p>':''}<div class="lj-postcards">${city.photos.map((p,i)=>`<button class="lj-postcard" data-photo="${i}" aria-label="Enlarge ${p.alt}"><img src="${p.src}" alt="${p.alt}" loading="lazy"><span class="lj-image-fallback" hidden>✧<br>${p.alt}</span><span class="lj-photo-caption">${p.caption}</span><small>0${i+1} / ${city.code} ${p.sample?'· sample photo':''}</small></button>`).join('')}</div><span class="lj-small">Click a postcard to look a little closer ↗</span>` : `<div class="lj-construction" role="status"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 17h32v13H8zM8 22l5-5m6 13 13-13m2 13 6-6M13 30v10m22-10v10"/></svg><h3>Under construction</h3><p>Little memories from ${city.name}, coming soon.</p></div>`;
    stage.innerHTML = `<div class="lj-arrival"><div class="lj-arrival-scene">${journeyWoodland()}<div class="lj-welcome"><span>YOU'VE ARRIVED</span><h1>Welcome to ${city.name}.</h1><p>Stay awhile. These are the moments worth keeping.</p></div><button class="lj-return" data-action="station">← Plan another journey</button></div><section class="lj-album" aria-label="${city.name} photo album"><span class="lj-kicker">POSTCARDS FROM</span><h2>${city.name}</h2>${albumContents}</section></div>`;
  }
  function closePhoto() { if(!overlay) return; overlay.remove(); overlay=null; lastPhotoButton?.focus(); }
  function showPhoto(index) {
    photoIndex=(index+city.photos.length)%city.photos.length;
    const p=city.photos[photoIndex];
    if(!overlay) { overlay=document.createElement('div');overlay.className='lj-lightbox';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label',`${city.name} photographs`);root.append(overlay); }
    overlay.innerHTML=`<button class="lj-lightbox-close" data-action="close-photo" aria-label="Close enlarged photo">×</button><figure><img src="${p.src}" alt="${p.alt}"><span class="lj-image-fallback" hidden>Image unavailable<br>${p.alt}</span><figcaption>${p.caption}<small>${city.name} · ${photoIndex+1} / ${city.photos.length}${p.sample?' · Sample photo':''}</small></figcaption></figure><div class="lj-lightbox-nav"><button data-action="prev" aria-label="Previous photo">←</button><span>little moments, held close</span><button data-action="next" aria-label="Next photo">→</button></div>`;
    overlay.querySelector('button').focus();
  }
  root.addEventListener('error',e=>{if(e.target.tagName==='IMG'){e.target.hidden=true;const fallback=e.target.nextElementSibling;if(fallback)fallback.hidden=false;}},true);
  root.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(e.target===overlay) {closePhoto();return;}
    if(!b)return;
    if(b.dataset.city) {city=journeyDestinations.find(d=>d.id===b.dataset.city);ticket();}
    else if(b.dataset.photo!==undefined) {lastPhotoButton=b;showPhoto(Number(b.dataset.photo));}
    else ({station,ride,arrive,'close-photo':closePhoto,prev:()=>showPhoto(photoIndex-1),next:()=>showPhoto(photoIndex+1)})[b.dataset.action]?.();
    if(!overlay && b.dataset.action) stage.querySelector('button')?.focus();
  });
  root.addEventListener('keydown',e=>{
    if(!overlay)return;
    if(['Escape','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();e.stopPropagation();if(e.key==='Escape')closePhoto();else showPhoto(photoIndex+(e.key==='ArrowLeft'?-1:1));}
    if(e.key==='Tab') { const buttons=[...overlay.querySelectorAll('button')];const first=buttons[0],last=buttons.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();} }
  });
  station();
}
