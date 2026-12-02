const root = $("#pageRoot");

function heading(title, subtitle, demo=true) {
  return `<div class="page-heading"><div><h1>${title}</h1><p>${subtitle}</p></div>${demo ? '<span class="demo-label">DEMONSTRATION DATA</span>' : ""}</div>`;
}

function overviewPage() {
  return `<div class="page">
    ${heading("Device Activity Overview","Your Digital Activity, Organized.",true)}
    <div class="banner" id="activityBanner"><span class="banner-icon">i</span><span><strong>Activity update available</strong><p>Your demonstration dashboard has been synchronized with the latest sample activity.</p></span><button id="dismissBanner" aria-label="Dismiss notification">×</button></div>
    <div class="dashboard-grid">
      <section class="card map-card"><div class="card-head"><h2>Location Overview</h2><button data-action="refresh-location">Refresh location</button></div><div class="map-wrap"><div id="overviewMap"></div><div class="location-panel"><strong>125 Lexington Avenue</strong><span>New York, NY 10016, USA</span><span><i></i>Updated today, 10:42 AM</span></div></div></section>
      <section class="card screens-card"><div class="card-head"><h2>Recent Screenshots</h2><button data-page="screen">View all</button></div><div class="screenshots">
        ${[0,1,2].map((n,i)=>`<button class="shot" data-preview="${DI.sampleImages[n]}" data-gallery-index="${n}"><img src="${DI.sampleImages[n]}" alt="Demonstration screenshot ${i+1}" loading="lazy"><span class="shot-overlay"></span><span class="shot-info"><span><strong>Dec ${18-i}</strong><small>${["10:42 AM","09:18 AM","Yesterday"][i]}</small></span><i>◉</i></span></button>`).join("")}
      </div></section>
      <section class="card device-card"><div class="card-head"><h2>Device Information</h2><button data-page="device">View details</button></div><div class="device-grid">
        ${[
          ["▰","Device","Personal iPhone"],["◫","Model","iPhone 15 Pro"],
          ["◉","Operating system","iOS 17.6"],["⌁","Battery","82%"],
          ["✓","Status","Active"],["▦","App version","4.8.2"],
          ["↻","Last sync","10:42 AM"],["◆","Connection","Securely connected"]
        ].map(r=>`<div class="device-row"><i>${r[0]}</i><span><small>${r[1]}</small><strong class="${r[1]==="Status"?"status-live":""}">${r[2]}</strong></span></div>`).join("")}
      </div></section>
      <div class="stats-grid">
        ${[
          ["cyan","◫","1,284","Communication","Conversations","+12.6%"],
          ["green","☎","568","Calls","Call records","+8.2%"],
          ["purple","▧","3,914","Photos","Media items","+18.4%"],
          ["orange","◉","842","Updates","Social updates","+5.7%"]
        ].map(s=>`<article class="card stat-card ${s[0]}" data-stat="${s[3]}"><div class="stat-top"><span class="stat-icon">${s[1]}</span><span class="stat-percent">${s[5]} ▲</span></div><strong class="num">${s[2]}</strong><small>${s[4]}</small></article>`).join("")}
      </div>
      <section class="card analytics-card"><div class="card-head"><h2>Communication Analytics</h2><div class="chart-toolbar"><button class="active" data-range="today">Today</button><button data-range="7">7 days</button><button data-range="30">30 days</button><button data-range="custom">Custom</button></div></div><div class="charts-grid"><div class="chart-panel"><h3>Daily Activity</h3><canvas id="overviewDailyChart"></canvas></div><div class="chart-panel"><h3>Hourly Activity</h3><canvas id="overviewHourlyChart"></canvas></div><div class="usage-strip">
        ${[["Monthly usage","42h 18m"],["Communication duration","7h 42m"],["Average daily","2h 18m"],["Incoming / outgoing","58% / 42%"]].map(v=>`<div class="usage-item"><span>${v[0]}</span><strong>${v[1]}</strong></div>`).join("")}
      </div></div></section>
    </div>
  </div>`;
}

function communicationPage() {
  const contacts=["Sophie Miller","Daniel Cooper","Emily Wilson","Michael Chen","Olivia Brown","James Carter"];
  const previews=["See you tomorrow morning!","The proposal looks great.","Shared a photo","Are you available at 4?","Thanks, that's helpful.","Voice message"];
  return `<div class="page">${heading("Communication Insights","Fictional conversations and contact activity.",true)}
  <section class="two-pane"><aside class="contact-list"><div class="content-toolbar"><div class="search-box"><span>⌕</span><input class="contact-search" placeholder="Search contacts"></div></div>
  ${contacts.map((name,i)=>`<button class="contact ${i===0?"active":""}" data-contact="${i}"><span class="avatar-wrap"><img src="${DI.avatars[i]}" alt="${name}">${i<4?'<i class="online-dot"></i>':""}</span><span class="contact-copy"><strong>${name}</strong><span>${previews[i]}</span></span><span class="contact-meta"><small>${i===0?"10:42 AM":"Yesterday"}</small>${i===0?'<b class="unread">2</b>':""}</span></button>`).join("")}</aside>
  <div class="conversation"><header class="conversation-head"><img src="${DI.avatars[0]}" alt="Sophie Miller"><span><strong id="conversationName">Sophie Miller</strong><small id="conversationStatus">Online • demonstration contact</small></span><button data-action="video-call">▢</button><button data-action="voice-call">☎</button></header><div class="messages">
    <div class="date-divider">Today, December 18</div><div class="message-row"><div class="bubble">Hi Alex! How did the presentation go?<small>9:36 AM</small></div></div><div class="message-row outgoing"><div class="bubble">It went really well. The team liked the updated dashboard.<small>9:41 AM ✓✓</small></div></div><div class="message-row"><div class="bubble">That's fantastic! Can you send me a preview?<small>9:43 AM</small></div></div><div class="message-row outgoing"><div class="bubble image-bubble"><img src="${DI.sampleImages[1]}" alt="Demo shared image"><small>9:48 AM ✓✓</small></div></div><div class="message-row"><div class="bubble">This looks excellent. See you tomorrow morning?<small>10:02 AM</small></div></div><div class="message-row outgoing"><div class="bubble voice-bubble"><i>▶</i><span class="wave"></span><small>0:18</small></div></div>
  </div><div class="conversation-input"><button aria-label="Add attachment">＋</button><input id="messageInput" placeholder="Write a demonstration message"><button id="sendMessage" aria-label="Send message">➤</button></div></div></section></div>`;
}

function callsPage() {
  const names=["Sophie Miller","Daniel Cooper","Emily Wilson","Michael Chen","Olivia Brown","James Carter"];
  const types=["Incoming","Outgoing","Missed","Incoming","Outgoing","Missed"];
  return `<div class="page">${heading("Call History","Voice and video call records.",true)}
  <section class="card"><div class="content-toolbar"><div class="search-box"><span>⌕</span><input id="callSearch" placeholder="Search call history"></div><div class="filter-pills"><button class="active" data-call-filter="all">All</button><button data-call-filter="incoming">Incoming</button><button data-call-filter="outgoing">Outgoing</button><button data-call-filter="missed">Missed</button></div></div><div class="call-table"><div class="table-row header"><span>Contact</span><span>Type</span><span>Duration</span><span>Date & time</span><span>Actions</span></div>
  ${names.map((name,i)=>{const type=types[i];return `<div class="table-row call-row" data-type="${type.toLowerCase()}"><div class="call-person"><img src="${DI.avatars[i]}" alt="${name}"><span><strong>${name}</strong><small>Fictional contact</small></span></div><strong class="call-type ${type.toLowerCase()}">${type==="Incoming"?"↙":type==="Outgoing"?"↗":"↘"} ${type}</strong><span>${type==="Missed"?"—":["12:24","4:08","18:52","7:15","25:40","—"][i]}</span><span><strong>${i<2?"Today":"Dec "+(17-i)}</strong><br><small>${["10:32 AM","9:14 AM","Yesterday","Dec 16","Dec 15","Dec 14"][i]}</small></span><span class="call-actions"><button data-action="voice-call" title="Voice call">☎</button><button data-action="video-call" title="Video call">▢</button></span></div>`}).join("")}</div></section></div>`;
}

function mediaPage() {
  return `<div class="page">${heading("Media Gallery","Photos and videos from demonstration records.",true)}
  <section class="card"><div class="content-toolbar"><div class="search-box"><span>⌕</span><input id="mediaSearch" placeholder="Search media"></div><div class="filter-pills"><button class="active" data-media-filter="all">All media</button><button data-media-filter="photo">Photos</button><button data-media-filter="video">Videos</button></div></div><div class="gallery-grid" style="padding:12px">
  ${DI.sampleImages.map((img,i)=>`<button class="gallery-item" data-preview="${img}" data-media-type="${i%3===2?"video":"photo"}"><img src="${img}" alt="Sample media ${i+1}" loading="lazy"><span class="gallery-info"><span><strong>${i%3===2?"Demo video.mp4":"IMG_"+(4821+i)+".jpg"}</strong><small>Dec ${18-i} • ${i%3===2?"00:24":"2.4 MB"}</small></span><small>${i%3===2?"▷":"▧"}</small></span></button>`).join("")}
  </div></section></div>`;
}

function updatesPage() {
  const names=["Sophie Miller","Daniel Cooper","Emily Wilson","Michael Chen","Olivia Brown","James Carter","Noah Smith","Ava Taylor"];
  return `<div class="page">${heading("Social Updates","Recent demonstration updates.",true)}
  <section class="card"><div class="content-toolbar"><div class="filter-pills"><button class="active" data-update-filter="all">Recent</button><button data-update-filter="viewed">Viewed</button><button data-update-filter="unviewed">Unviewed</button></div></div><div class="updates-grid" style="padding:12px">
  ${names.map((name,i)=>`<button class="update-card" data-update-state="${i<5?"viewed":"unviewed"}" data-preview="${DI.sampleImages[i%DI.sampleImages.length]}"><img class="update-thumb" src="${DI.sampleImages[i%DI.sampleImages.length]}" alt="${name} update"><span class="update-person"><img src="${DI.avatars[i%DI.avatars.length]}" alt="${name}"><span><strong>${name}</strong><small>${i<3?"2 min ago":i<6?"Today":"Yesterday"}</small></span></span></button>`).join("")}</div></section></div>`;
}

function locationsPage() {
  const points=["125 Lexington Avenue","Herald Square","Bryant Park","Chelsea Market","Washington Square"];
  const times=["Today • 10:42 AM","Today • 9:18 AM","Yesterday • 6:32 PM","Yesterday • 1:15 PM","Dec 16 • 8:20 PM"];
  return `<div class="page">${heading("Location History","Simulated location timeline for New York City.",true)}
  <div class="location-layout"><aside class="timeline">${points.map((p,i)=>`<div class="timeline-item"><strong>${p}</strong><span>${times[i]}</span><span>${["New York, NY","Manhattan, NY","Bryant Park, NY","75 9th Ave, NY","Greenwich Village, NY"][i]}</span></div>`).join("")}</aside><div class="history-map-wrap"><div id="historyMap"></div></div></div></div>`;
}

function screenPage() {
  return `<div class="page">${heading("Screen Records","Captured screen samples.",true)}
  <section class="card"><div class="content-toolbar"><div class="search-box"><span>⌕</span><input id="screenSearch" placeholder="Search records"></div></div><div class="gallery-grid" style="padding:12px">
  ${DI.sampleImages.slice(0,6).map((img,i)=>`<button class="gallery-item" data-preview="${img}"><img src="${img}" alt="Screen record ${i+1}" loading="lazy"><span class="gallery-info"><span><strong>Screen Record ${String(i+1).padStart(2,"0")}</strong><small>Dec ${18-i} • ${["10:42","09:18","Yesterday","Yesterday","Dec 16","Dec 16"][i]}</small></span><small>◉</small></span></button>`).join("")}</div></section></div>`;
}

function devicePage() {
  return `<div class="page">${heading("Device Information","Authorized demonstration device profile.",true)}
  <div class="device-detail-layout"><section class="detail-card"><h2>Device overview</h2>${[["Device name","Personal iPhone"],["Device model","iPhone 15 Pro"],["Operating system","iOS 17.6"],["Application version","Digital Insights 4.8.2"],["Device status","Active"]].map(r=>`<div class="detail-row"><span>${r[0]}</span><strong>${r[1]}</strong></div>`).join("")}</section><section class="detail-card"><h2>Battery & storage</h2>${[["Battery level","82%"],["Battery state","Not charging"],["Storage used","68 GB"],["Available storage","32 GB"],["Storage capacity","100 GB"]].map(r=>`<div class="detail-row"><span>${r[0]}</span><strong>${r[1]}</strong></div>`).join("")}<div class="storage-bar"><i></i></div></section><section class="detail-card"><h2>Synchronization</h2>${[["Last synchronization","Today, 10:42 AM"],["Sync status","Complete"],["Connection","Secure connection"],["Network","Wi-Fi"],["Security","Encrypted"]].map(r=>`<div class="detail-row"><span>${r[0]}</span><strong>${r[1]}</strong></div>`).join("")}</section><section class="detail-card"><h2>Application information</h2>${[["Environment","Demonstration"],["Data source","Fictional sample records"],["Privacy mode","Enabled"],["Region","United States"],["License","Premium"]].map(r=>`<div class="detail-row"><span>${r[0]}</span><strong>${r[1]}</strong></div>`).join("")}</section></div></div>`;
}

function analyticsPage() {
  const metrics=[["Conversations","1,284"],["Calls","568"],["Photos","3,914"],["Videos","326"],["Updates","842"]];
  return `<div class="page">${heading("Activity Analytics","A complete view of simulated activity.",true)}
  <div class="analytics-page-grid">${metrics.map(m=>`<article class="metric-card"><span>${m[0]}</span><strong>${m[1]}</strong></article>`).join("")}</div>
  <section class="card" style="margin-top:12px"><div class="card-head"><h2>Activity trends</h2><div class="chart-toolbar"><button class="active" data-analytics-range="today">Today</button><button data-analytics-range="7">7 days</button><button data-analytics-range="30">30 days</button><button data-analytics-range="custom">Custom</button></div></div><div class="charts-grid analytics-charts"><div class="chart-panel wide"><h3>Daily Activity</h3><canvas id="analyticsBarChart"></canvas></div><div class="chart-panel"><h3>Activity Mix</h3><canvas id="analyticsDoughnutChart"></canvas></div><div class="chart-panel"><h3>Weekly Trend</h3><canvas id="analyticsLineChart"></canvas></div><div class="chart-panel"><h3>Monthly Activity</h3><canvas id="analyticsMonthlyChart"></canvas></div></div></section></div>`;
}

function settingsPage() {
  return `<div class="page">${heading("Settings","Manage demonstration account preferences.",false)}
  <div class="settings-layout"><aside class="settings-tabs"><button class="active" data-setting-tab="account">Account</button><button data-setting-tab="notifications">Notifications</button><button data-setting-tab="appearance">Appearance</button><button data-setting-tab="privacy">Privacy</button><button data-setting-tab="application">Application</button></aside><section class="settings-panel">
  <div class="settings-section active" data-setting-section="account"><h2>Account information</h2><div class="setting-row"><span><strong>Alex Morgan</strong><small>alex.morgan@example.com</small></span><button data-action="edit-profile">Edit profile</button></div><div class="setting-row"><span><strong>Account role</strong><small>Administrator</small></span><strong>Premium</strong></div><div class="setting-row"><span><strong>Sign out</strong><small>End this demonstration session</small></span><button class="signout-button" id="settingsSignOut">Sign out</button></div></div>
  <div class="settings-section" data-setting-section="notifications"><h2>Notification preferences</h2><div class="setting-row"><span><strong>Activity alerts</strong><small>New demonstration activity</small></span><button class="toggle active" data-toggle><i></i></button></div><div class="setting-row"><span><strong>Device synchronization</strong><small>Successful sync notifications</small></span><button class="toggle active" data-toggle><i></i></button></div><div class="setting-row"><span><strong>Location updates</strong><small>Sample location changes</small></span><button class="toggle" data-toggle><i></i></button></div></div>
  <div class="settings-section" data-setting-section="appearance"><h2>Dashboard appearance</h2><div class="setting-row"><span><strong>Dark mode</strong><small>Use a dark dashboard theme</small></span><button class="toggle" id="themeToggle" data-toggle><i></i></button></div><div class="setting-row"><span><strong>Compact cards</strong><small>Reduce dashboard spacing</small></span><button class="toggle" data-toggle><i></i></button></div></div>
  <div class="settings-section" data-setting-section="privacy"><h2>Privacy settings</h2><div class="setting-row"><span><strong>Hide demonstration label</strong><small>Visual display preference</small></span><button class="toggle" data-toggle><i></i></button></div><div class="setting-row"><span><strong>Clear local preferences</strong><small>Remove saved demonstration settings</small></span><button class="signout-button" id="clearPreferences">Clear</button></div></div>
  <div class="settings-section" data-setting-section="application"><h2>Application information</h2><div class="setting-row"><span><strong>Application</strong><small>Digital Insights</small></span><strong>4.8.2</strong></div><div class="setting-row"><span><strong>Data mode</strong><small>Fictional sample records only</small></span><strong>Demo</strong></div><div class="setting-row"><span><strong>Privacy</strong><small>No covert tracking or private integrations</small></span><strong>Enabled</strong></div></div>
  </section></div></div>`;
}

const pages={overview:overviewPage,communication:communicationPage,calls:callsPage,media:mediaPage,updates:updatesPage,locations:locationsPage,screen:screenPage,device:devicePage,analytics:analyticsPage,settings:settingsPage};

document.addEventListener("pagechange",event=>{
  const page=event.detail.page;
  root.innerHTML=pages[page]?pages[page]():overviewPage();
  bindPageActions(page);
  if(page==="overview"){initOverviewMap();setTimeout(initOverviewCharts,50)}
  if(page==="locations")initHistoryMap();
  if(page==="analytics")setTimeout(initAnalyticsCharts,50);
});
