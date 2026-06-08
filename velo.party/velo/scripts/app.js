/* ============================================================
   Velo.party — combined single-page app.
   Shared nav + footer, hash router, four page renderers.
   Routes:  #/  ·  #/rides  ·  #/ride/<id>  ·  #/submit
   ============================================================ */
(function(){
  const I = Velo.icon.bind(Velo);

  /* ---------------- shared chrome (hash hrefs) ---------------- */
  function navHTML(active){
    const link=(href,label,key)=>`<li><a href="${href}"${active===key?' aria-current="page"':''}>${label}</a></li>`;
    return `
    <header class="site-nav"><div class="wrap site-nav__inner">
      <a class="brand" href="#/">
        <span class="brand__mark" style="color:#fff">${I('bike')}</span>
        <span class="brand__word">velo<b>.party</b></span>
      </a>
      <nav aria-label="Primary"><ul class="nav-links">
        ${link('#/','Home','home')}
        ${link('#/rides','Rides','rides')}
        ${link('#/submit','Submit a ride','submit')}
      </ul></nav>
      <div class="nav-cta"><a class="btn btn--accent btn--sm" href="#/submit">Post a ride ${I('arrow')}</a></div>
    </div></header>`;
  }

  function footerHTML(){
    return `
    <footer class="site-footer">
      <div class="footer-stripe stripe"></div>
      <div class="wrap" style="padding-block:56px; display:grid; grid-template-columns:1.4fr 1fr 1fr; gap:40px;">
        <div>
          <a class="brand" href="#/" style="margin-bottom:14px">
            <span class="brand__mark" style="color:#fff">${I('bike')}</span>
            <span class="brand__word" style="color:#E9F4D6">velo<b style="color:#F2542D">.party</b></span>
          </a>
          <p style="max-width:34ch; color:#A6E98C; margin:0">A community calendar for social bike rides. No racing, no egos — just people, bikes, and the good wet woods.</p>
        </div>
        <div>
          <p class="eyebrow" style="color:#66D86A; margin:0 0 14px">Ride</p>
          <ul style="list-style:none; padding:0; margin:0; display:grid; gap:10px; font-size:15px">
            <li><a href="#/rides">Upcoming rides</a></li>
            <li><a href="#/submit">Post your ride</a></li>
            <li><a href="#/culture">Ride culture</a></li>
            <li><a href="#/origin">Our story</a></li>
          </ul>
        </div>
        <div>
          <p class="eyebrow" style="color:#66D86A; margin:0 0 14px">Find us</p>
          <ul style="list-style:none; padding:0; margin:0; display:grid; gap:10px; font-size:15px">
            <li><a href="#/">Instagram</a></li>
            <li><a href="#/">Strava club</a></li>
            <li><a href="#/">Signal group</a></li>
            <li><a href="#/">Newsletter</a></li>
          </ul>
        </div>
      </div>
      <div class="wrap" style="border-top:2px solid #135B36; padding-block:22px; display:flex; justify-content:space-between; gap:16px; flex-wrap:wrap;">
        <p class="mono" style="margin:0; font-size:12px; color:#66D86A">Built for the ♥ of 🚲 🚲 🚲</p>
        <p class="mono" style="margin:0; font-size:12px; color:#66D86A">© 2026 velo.party · all paces welcome</p>
      </div>
    </footer>`;
  }

  /* ---------------- HOME ---------------- */
  function renderHome(){
    const soon = [...VELO_RIDES].sort(Velo.byDate).slice(0,6).map(r=>{
      const d=Velo.part(r.rideDate), v=Velo.vibeOf(r);
      return `<a class="soonrow" href="#/ride/${r.id}">
        <span class="sdate"><b>${d.getDate()}</b><span>${Velo.MONTHS[d.getMonth()]}</span></span>
        <span><span class="sname">${r.rideName}</span>
        <span class="smeta">${Velo.DOW[d.getDay()]} · ${Velo.fmtTime(r.startTime)} · ${r.distance}km · ${v.label}</span></span>
        <span class="sarrow">${I('arrow')}</span></a>`;
    }).join('');

    return `<div class="pg-home">
      <section class="hero">
        <div class="hero__bg"><div class="hero__paper dot-paper"></div><div class="ridge">${Velo.ridgeScene()}</div></div>
        <div class="wrap"><div class="hero-grid">
          <div class="hero-copy">
            <span class="eyebrow eyebrow--coral"><span style="width:8px;height:8px;border-radius:50%;background:var(--coral-500);display:inline-block"></span> A community calendar for social bike rides</span>
            <h1 class="manifesto">
              <span class="ln">Ride <span class="hl hl--moss">bikes</span>,</span>
              <span class="ln">make <span class="hl">pals</span>,</span>
              <span class="ln">get <span class="hl hl--amber">gloriously</span></span>
              <span class="ln">muddy.</span>
            </h1>
            <p class="hero-lede">From your <b>first-ever group ride</b> to gritty dawn gravel in the rain — velo.party is where the whole spectrum of riders shows up. <b>No racing. No egos. Nobody gets dropped.</b> Just bikes, good company, and the wet green woods.</p>
            <div class="hero-cta">
              <a class="btn btn--primary btn--lg" href="#/rides">See upcoming rides <span style="display:inline-flex;width:1.1em">${I('arrow')}</span></a>
              <a class="btn btn--lg" href="#/submit">Post your ride</a>
            </div>
            <div class="hero-stats">
              <div class="hstat"><b>40+</b><span>Rides a season</span></div>
              <div class="hstat"><b>All paces</b><span>No-drop guarantee</span></div>
              <div class="hstat"><b>$0</b><span>Always free</span></div>
            </div>
          </div>
          <aside class="soon" aria-label="Next rides"><div class="soon__card">
            <div class="soon__head"><h2>Next out the door</h2><span class="soon__pulse" aria-hidden="true"></span></div>
            <div class="soon__list">${soon}</div>
            <div class="soon__foot"><a class="btn btn--block btn--sm" href="#/rides">Full ride calendar →</a></div>
          </div></aside>
        </div></div>
      </section>

      <section class="section" id="origin">
        <div class="wrap-lg"><div class="origin-grid">
          <div class="origin-art">
            <div class="badge"><span class="stamp"><span style="display:inline-flex;width:14px">${I('leaf')}</span> Est. a rainy Tuesday</span></div>
            <div class="ridge">${Velo.ridgeScene()}</div>
            <div style="position:absolute; bottom:-6px; right:-10px; width:150px; z-index:3;">${Velo.fern(1)}</div>
          </div>
          <div>
            <span class="eyebrow eyebrow--moss">Our story</span>
            <h2 class="pull" style="margin-top:14px">It started with four people, two thermoses, and a very wet map.</h2>
            <div class="prose">
              <p>Velo.party began as a group text. A handful of us were tired of rides that turned into races — tired of being either too slow for the fast bunch or too keen for the coffee crowd. So we made our own: show up, roll out, wait at the top, finish together.</p>
              <p>Word got around. The text became a spreadsheet, the spreadsheet became this calendar. Today it's hosts all over the region posting everything from gentle no-drop loops to all-day gravel epics — but the rule hasn't changed. Come for the ride, stay for the people.</p>
              <p>This site is run by volunteers and powered by the goodwill of anyone who hits "post a ride." It will always be free, and you will always be welcome.</p>
            </div>
            <a class="btn btn--accent" href="#/submit" style="margin-top:8px">Host a ride of your own →</a>
          </div>
        </div></div>
      </section>

      <section class="section section--alt" id="culture">
        <div class="wrap-lg">
          <div class="section-head"><div>
            <span class="eyebrow eyebrow--coral">House rules</span>
            <h2 class="section-title" style="margin-top:12px; font-size:var(--text-4xl)">How we roll</h2>
            <p class="section-sub">Six small agreements that keep velo.party warm, weird, and genuinely open to everyone. Show up with these and you're already one of us.</p>
          </div></div>
          <div class="rules">
            <article class="rule"><div class="rule__n">1</div><h3>Nobody gets dropped</h3><p>We regroup at the top of every climb and every turn. The ride moves at the pace of its people — full stop.</p></article>
            <article class="rule"><div class="rule__n">2</div><h3>All bikes welcome</h3><p>Carbon, steel, borrowed, e-assist, basket-and-bell commuter — if it rolls, it rides. No bike shaming, ever.</p></article>
            <article class="rule"><div class="rule__n">3</div><h3>It's not a race</h3><p>Strava is for you, not against your friends. We ride for the experience, the views, and the snacks — not the podium.</p></article>
            <article class="rule"><div class="rule__n">4</div><h3>First-timers go first</h3><p>New rider? Tell a host — we'll buddy you up, show you the signals, and make sure your first one isn't your last.</p></article>
            <article class="rule"><div class="rule__n">5</div><h3>Leave it better</h3><p>Pack out your gel wrappers, wave at hikers, close the gates. The wet woods host us; we look after them.</p></article>
            <article class="rule"><div class="rule__n">6</div><h3>Rowdy, not reckless</h3><p>Bring the big energy and the costume box. Keep the wheels rubber-side-down and look out for each other on the road.</p></article>
          </div>
        </div>
      </section>

      <section class="cta-band">
        <div class="ridge">${Velo.ridgeScene()}</div>
        <div class="wrap cta-inner">
          <h2>Your people are<br><em>already rolling.</em></h2>
          <p>There's a ride this week with your name on it. Clip in.</p>
          <div style="display:flex; gap:14px; justify-content:center; flex-wrap:wrap">
            <a class="btn btn--accent btn--lg" href="#/rides">Find a ride</a>
            <a class="btn btn--amber btn--lg" href="#/submit">Post a ride</a>
          </div>
        </div>
      </section>
    </div>`;
  }

  /* ---------------- RIDES ---------------- */
  function matches(r,f){
    if(f==='all') return true;
    const t=(r.startTime||'').split(':').map(Number)[0]||0;
    if(f==='nodrop') return r.rowdiness<=1||r.spiciness<=1||/no-drop/i.test(r.pace);
    if(f==='cafe') return r.spiciness<=2 && t<12;
    if(f==='gravel') return /gravel|dirt|single/i.test(r.routeSurfaces);
    if(f==='night') return t>=19;
    if(f==='party') return r.rowdiness>=4;
    if(f==='big') return r.spiciness>=4||r.elevationGain>=900;
    return true;
  }
  function miniMeter(value,kind){ let s=''; for(let i=1;i<=5;i++) s+=`<span class="minipip ${i<=value?'on-'+kind:''}"></span>`; return `<div class="minimeter">${s}</div>`; }
  function rideCard(r){ const v=Velo.vibeOf(r); return `<a class="ridecard" href="#/ride/${r.id}">
    <div class="ridecard__body">
      <div class="ridecard__topline"><span class="chip ${v.cls}">${I(v.icon)} ${v.label}</span><span class="chip chip--solid">${Velo.fmtTime(r.startTime)}–${Velo.fmtTime(r.endTime)}</span></div>
      <h3 class="ridecard__name">${r.rideName}</h3>
      <p class="ridecard__host">${I('user')} Hosted by ${r.hostedBy} &nbsp;·&nbsp; ${I('pin')} ${r.startLocation}</p>
      <p class="ridecard__desc">${r.rideDescription}</p>
      <div class="ridecard__chips">${Velo.surfaceChips(r.routeSurfaces)}</div>
    </div>
    <div class="ridecard__rail">
      <div class="railrow"><span class="k">${I('road')} Distance</span><span class="v">${r.distance}<small>km</small></span></div>
      <div class="railrow"><span class="k">${I('mountain')} Climb</span><span class="v">${r.elevationGain}<small>m</small></span></div>
      <div class="railrow"><span class="k">🌶 Spicy</span>${miniMeter(r.spiciness,'spice')}</div>
      <div class="railrow"><span class="k">🎉 Rowdy</span>${miniMeter(r.rowdiness,'rowdy')}</div>
      <div class="rail-go">Read more ${I('arrow')}</div>
    </div></a>`; }

  function ridesAgenda(filter){
    const list=VELO_RIDES.filter(r=>matches(r,filter)).sort(Velo.byDate);
    const groups={}; for(const r of list)(groups[r.rideDate]||=[]).push(r);
    const dates=Object.keys(groups).sort();
    if(!dates.length) return `<div class="empty">No rides match that filter yet — try another, or <a href="#/submit">post one</a>.</div>`;
    return dates.map(date=>{ const d=Velo.part(date);
      return `<div class="daygroup"><div class="dayrail"><div>
        <div class="dayrail__mon">${Velo.MON_LONG[d.getMonth()]}</div>
        <div class="dayrail__big">${d.getDate()}</div>
        <div class="dayrail__dow">${Velo.DOW_LONG[d.getDay()]}</div>
        <div class="dayrail__rule"></div></div></div>
        <div class="daycards">${groups[date].map(rideCard).join('')}</div></div>`;
    }).join('');
  }
  function countText(filter){ const n=VELO_RIDES.filter(r=>matches(r,filter)).length; return `${n} ride${n!==1?'s':''} · all paces welcome`; }

  function renderRides(){
    return {
      html: `<div class="pg-rides">
        <section class="rides-head"><div class="ridge">${Velo.ridgeScene()}</div>
          <div class="wrap">
            <span class="eyebrow eyebrow--coral">The calendar</span>
            <h1 class="rides-title">Upcoming <em>rides</em></h1>
            <p class="rides-sub">Every social ride hosts have posted, soonest first. Pick a pace, find your people, and roll out. Tap any ride for the full story.</p>
          </div>
        </section>
        <div class="toolbar"><div class="wrap">
          <div class="filters" id="filters">
            <button class="fbtn" data-f="all" aria-pressed="true">All rides</button>
            <button class="fbtn" data-f="nodrop">No-drop / easy</button>
            <button class="fbtn" data-f="cafe">Café pace</button>
            <button class="fbtn" data-f="gravel">Gravel &amp; dirt</button>
            <button class="fbtn" data-f="night">Night rides</button>
            <button class="fbtn" data-f="party">Party</button>
            <button class="fbtn" data-f="big">Big days</button>
          </div>
          <span class="toolbar__count" id="count">${countText('all')}</span>
        </div></div>
        <section class="agenda"><div class="wrap-lg" id="agenda">${ridesAgenda('all')}</div></section>
      </div>`,
      init(){
        const filters=document.getElementById('filters');
        filters.addEventListener('click', e=>{
          const b=e.target.closest('.fbtn'); if(!b) return;
          filters.querySelectorAll('.fbtn').forEach(x=>x.setAttribute('aria-pressed', x===b));
          document.getElementById('agenda').innerHTML=ridesAgenda(b.dataset.f);
          document.getElementById('count').textContent=countText(b.dataset.f);
        });
      }
    };
  }

  /* ---------------- RIDE DETAIL ---------------- */
  function renderRide(id){
    const r=VELO_RIDES.find(x=>x.id===id)||VELO_RIDES[0];
    const d=Velo.part(r.rideDate), v=Velo.vibeOf(r);
    const spiceWord=['','Pancake-flat','Gentle rollers','Some bite','Properly spicy','Bring your legs'][r.spiciness];
    const rowdyWord=['','Zen & quiet','Chatty','Lively','Big energy','Full carnival'][r.rowdiness];
    function meter(lab,ic,val,kind,word){ let s=''; for(let i=1;i<=5;i++) s+=`<span class="seg ${i<=val?'on-'+kind:''}"></span>`;
      return `<div class="meter2"><div class="meter2__top"><span class="meter2__lab">${ic} ${lab}</span><span class="meter2__word">${word} · ${val}/5</span></div><div class="meter2__track">${s}</div></div>`; }
    const more=VELO_RIDES.filter(x=>x.id!==r.id && Velo.part(x.rideDate).getMonth()===d.getMonth()).sort(Velo.byDate).slice(0,3);
    const pool=more.length>=3?more:VELO_RIDES.filter(x=>x.id!==r.id).sort(Velo.byDate).slice(0,3);
    const moreCards=pool.map(x=>{ const dx=Velo.part(x.rideDate), vx=Velo.vibeOf(x);
      return `<a class="minicard" href="#/ride/${x.id}"><div class="top"><div class="d">${dx.getDate()}<small>${Velo.MONTHS[dx.getMonth()]}</small></div><span class="chip ${vx.cls}" style="margin-left:auto">${vx.label}</span></div><div class="nm"><b>${x.rideName}</b><span>${Velo.fmtTime(x.startTime)} · ${x.distance}km · ${x.elevationGain}m</span></div></a>`;
    }).join('');
    const elev=`<div class="gridlines"></div><div style="position:absolute; inset:0;">${Velo.elevProfile(r.elevationGain,900,240).replace('height:40px','height:100%')}</div><div style="position:absolute; left:14px; bottom:10px; font-family:var(--font-mono); font-size:11px; color:var(--ink-3); background:rgba(255,253,245,.8); padding:3px 8px; border-radius:4px; border:1.5px solid var(--ink)">${r.distance} km · ${r.elevationGain} m climbed</div>`;
    const routelink=r.routeUrl?`<a href="${r.routeUrl}" style="color:var(--fern-200); font-family:var(--font-mono); font-size:11px; letter-spacing:.08em; text-transform:uppercase; text-decoration:none; display:inline-flex; align-items:center; gap:6px">View route ${I('external')}</a>`:'';

    return `<div class="pg-ride">
      <div class="crumbs"><div class="wrap"><a href="#/rides">← All rides</a></div></div>
      <section class="rh"><div class="rh__bg dot-paper"></div><div class="ridge">${Velo.ridgeScene()}</div>
        <div class="wrap">
          <div class="rh__flags"><span class="chip ${v.cls}">${I(v.icon)} ${v.label}</span><span class="chip chip--solid">${Velo.DOW_LONG[d.getDay()]}</span><span class="chip">${r.pace}</span></div>
          <h1 class="rh__title">${r.rideName}</h1>
          <p class="rh__host">${I('user')} Hosted by ${r.hostedBy}</p>
          <div class="factbar">
            <div class="fact"><div class="k">${I('cal')} Date</div><div class="v">${Velo.MON_LONG[d.getMonth()].slice(0,3)} ${d.getDate()}<small>${Velo.DOW_LONG[d.getDay()]}</small></div></div>
            <div class="fact"><div class="k">${I('clock')} Roll-out</div><div class="v">${Velo.fmtTime(r.startTime)}<small>back by ${Velo.fmtTime(r.endTime)}</small></div></div>
            <div class="fact"><div class="k">${I('pin')} Meet at</div><div class="v" style="font-size:17px">${r.startLocation}</div></div>
            <div class="fact"><div class="k">${I('bike')} Pace</div><div class="v">${r.pace}<small>no-drop, we regroup</small></div></div>
          </div>
        </div>
      </section>
      <section class="ride-body"><div class="wrap-lg ride-grid">
        <div class="ride-main">
          <div class="block"><h2><span class="tick"></span> The ride</h2><p class="ride-desc">${r.rideDescription}</p></div>
          <div class="block">
            <h2><span class="tick" style="background:var(--moss-500)"></span> Terrain &amp; surfaces</h2>
            <div class="surf-list" style="margin-bottom:20px">${Velo.surfaceChips(r.routeSurfaces)}</div>
            <div class="mapph"><div class="strip"><span>Elevation profile</span><span>${routelink}</span></div><div class="mapcanvas">${elev}</div></div>
          </div>
          <div class="block"><h2><span class="tick" style="background:var(--amber-500)"></span> More rides this month</h2><div class="more-grid">${moreCards}</div></div>
        </div>
        <aside class="ride-side">
          <div class="statpanel" style="margin-bottom:24px">
            <h3>The vital stats</h3>
            <div class="bigstat"><div class="ns">${r.distance}<small>KM TOTAL</small></div><div class="ns">${r.elevationGain}<small>M OF CLIMBING</small></div></div>
            <div>${meter('Spiciness','🌶',r.spiciness,'spice',spiceWord)}${meter('Rowdiness','🎉',r.rowdiness,'rowdy',rowdyWord)}</div>
          </div>
          <div class="joincard"><div class="inner"><div class="stripe"></div><div class="pad">
            <h3>Coming along?</h3>
            <p>No sign-up, no fee — just show up. Tell a host if it's your first time and we'll look after you.</p>
            <div class="meta">
              <div>${I('cal')} ${Velo.DOW_LONG[d.getDay()]} ${Velo.MON_LONG[d.getMonth()]} ${d.getDate()}</div>
              <div>${I('clock')} Roll out ${Velo.fmtTime(r.startTime)} sharp</div>
              <div>${I('pin')} ${r.startLocation}</div>
            </div>
            <a class="btn btn--accent btn--block" href="#">Add to calendar</a>
            <a class="btn btn--block" href="#/submit" style="margin-top:10px">Host one like this</a>
          </div></div></div>
        </aside>
      </div></section>
    </div>`;
  }

  /* ---------------- SUBMIT ---------------- */
  function renderSubmit(){
    const tick=I('arrow').replace('M5 12h13M13 6l6 6-6 6','M5 12l4 4 10-11');
    const items=[
      'A date, a meeting spot, and a roll-out time',
      'Rough distance and climbing (a guess is fine)',
      'A surface mix so riders bring the right bike',
      'A couple of lines on the vibe and any stops',
      'Optional: a route link from Strava or Komoot',
    ];
    const check=items.map(t=>`<li><span class="bx">${tick}</span><span>${t}</span></li>`).join('');
    return `<div class="pg-submit">
      <section class="sub-head"><div class="ridge">${Velo.ridgeScene()}</div>
        <div class="wrap">
          <span class="eyebrow">Host a ride</span>
          <h1 class="sub-title">Got a route and<br>a <em>good morning</em> for it?</h1>
          <p class="sub-lede">Anyone can post a ride — first-time host or seasoned ride-leader. Fill this in, we'll check it over, and it lands on the calendar. The whole community can come roll with you.</p>
        </div>
      </section>
      <section class="sub-body"><div class="wrap-lg sub-grid">
        <aside>
          <div class="aside-card"><h3>What you'll need</h3><ul class="check">${check}</ul></div>
          <div class="aside-card" style="padding:20px"><div class="tip"><b>New to hosting?</b> Keep it short and friendly. Pick a pace, name a café for the end, and remember rule #1 — <b>nobody gets dropped.</b> We'll buddy you with an experienced host for your first one if you want.</div></div>
        </aside>
        <form class="formcard" onsubmit="return false">
          <div class="formcard__head"><h2>Post a ride</h2><span class="badge">Takes ~3 minutes</span></div>
          <div class="formcard__body"><div class="fgrid">
            <div class="field field--full"><label>Ride name <span class="req">*</span></label><input type="text" placeholder="e.g. Mossback Gravel Meander" /><span class="hint">Give it some character — this is the first thing people see.</span></div>
            <div class="field"><label>Hosted by <span class="req">*</span></label><input type="text" placeholder="Your name or crew" /></div>
            <div class="field"><label>Contact email <span class="req">*</span></label><input type="email" placeholder="you@email.com" /><span class="hint">Not shown publicly.</span></div>
            <div class="field"><label>Date <span class="req">*</span></label><input type="date" /></div>
            <div class="field"><label>Start location <span class="req">*</span></label><input type="text" placeholder="Where do we meet?" /></div>
            <div class="field"><label>Roll-out time <span class="req">*</span></label><input type="time" value="08:30" /></div>
            <div class="field"><label>Back by</label><input type="time" value="12:30" /></div>
            <div class="field"><label>Distance (km) <span class="req">*</span></label><input type="number" placeholder="45" /></div>
            <div class="field"><label>Elevation gain (m)</label><input type="number" placeholder="360" /></div>
            <div class="field field--full"><label>Route surfaces</label><div class="surf-pick">
              <label><input type="checkbox" checked /><span class="chip"><span class="surf-dot surf-dot--tarmac"></span>Road</span></label>
              <label><input type="checkbox" /><span class="chip"><span class="surf-dot surf-dot--gravel"></span>Gravel</span></label>
              <label><input type="checkbox" /><span class="chip"><span class="surf-dot surf-dot--dirt"></span>Dirt</span></label>
              <label><input type="checkbox" /><span class="chip"><span class="surf-dot surf-dot--single"></span>Singletrack</span></label>
              <label><input type="checkbox" /><span class="chip"><span class="surf-dot" style="background:var(--sky-500)"></span>Shared path</span></label>
            </div></div>
            <div class="field"><label>Spiciness 🌶</label><div class="pickrow spice">
              <input type="radio" name="spice" id="s1" /><label for="s1">1</label>
              <input type="radio" name="spice" id="s2" /><label for="s2">2</label>
              <input type="radio" name="spice" id="s3" checked /><label for="s3">3</label>
              <input type="radio" name="spice" id="s4" /><label for="s4">4</label>
              <input type="radio" name="spice" id="s5" /><label for="s5">5</label>
            </div><span class="hint">How hard are the climbs?</span></div>
            <div class="field"><label>Rowdiness 🎉</label><div class="pickrow rowdy">
              <input type="radio" name="rowdy" id="r1" /><label for="r1">1</label>
              <input type="radio" name="rowdy" id="r2" checked /><label for="r2">2</label>
              <input type="radio" name="rowdy" id="r3" /><label for="r3">3</label>
              <input type="radio" name="rowdy" id="r4" /><label for="r4">4</label>
              <input type="radio" name="rowdy" id="r5" /><label for="r5">5</label>
            </div><span class="hint">Quiet spin or rolling party?</span></div>
            <div class="field field--full"><label>Route link</label><input type="url" placeholder="Strava / Komoot / RideWithGPS URL" /></div>
            <div class="field field--full"><label>Tell us about it <span class="req">*</span></label><textarea placeholder="The vibe, the stops, what to bring, who it's for. Sell the snacks."></textarea></div>
          </div></div>
          <div class="formcard__foot"><p>We review every post — usually live within a day.</p><button class="btn btn--accent btn--lg" type="submit">Post my ride →</button></div>
        </form>
      </div></section>
    </div>`;
  }

  /* ---------------- router ---------------- */
  const navEl=document.getElementById('nav');
  const footEl=document.getElementById('footer');
  const view=document.getElementById('view');
  footEl.innerHTML=footerHTML();

  function parse(){
    let h=location.hash.replace(/^#\/?/,'');           // '', 'rides', 'ride/3', 'submit', 'culture', 'origin'
    if(h==='') return {page:'home'};
    const seg=h.split('/');
    if(seg[0]==='rides') return {page:'rides'};
    if(seg[0]==='submit') return {page:'submit'};
    if(seg[0]==='ride') return {page:'ride', id:seg[1]||'2'};
    if(seg[0]==='culture'||seg[0]==='origin') return {page:'home', scroll:seg[0]};
    return {page:'home'};
  }

  function route(){
    const {page,id,scroll}=parse();
    navEl.innerHTML=navHTML(page==='ride'?'rides':page);
    let init=null;
    if(page==='home'){ view.innerHTML=renderHome(); }
    else if(page==='rides'){ const o=renderRides(); view.innerHTML=o.html; init=o.init; }
    else if(page==='ride'){ view.innerHTML=renderRide(id); }
    else if(page==='submit'){ view.innerHTML=renderSubmit(); }
    if(init) init();
    if(scroll){ const t=document.getElementById(scroll); if(t){ t.scrollIntoView(); return; } }
    window.scrollTo(0,0);
  }

  window.addEventListener('hashchange', route);
  route();
})();
