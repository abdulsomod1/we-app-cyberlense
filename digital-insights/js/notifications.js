function bindPageActions(){
  document.querySelectorAll("#dismissBanner").forEach(b=>b.addEventListener("click",()=>{b.closest(".banner").remove();DI.toast("Notification dismissed")}));
  $$("[data-preview]").forEach(el=>el.addEventListener("click",()=>openPreview(el.dataset.preview)));
  $$("[data-action='refresh-location']").forEach(b=>b.addEventListener("click",()=>{initOverviewMap();DI.toast("Demonstration location refreshed")}));
  $$("[data-action='voice-call'],[data-action='video-call']").forEach(b=>b.addEventListener("click",()=>DI.toast(b.dataset.action==="video-call"?"Demo video call started":"Demo voice call started")));
  $$("[data-action='edit-profile']").forEach(b=>b.addEventListener("click",()=>DI.toast("Profile editing is available in this demo")));
  $$("[data-stat]").forEach(card=>card.addEventListener("click",()=>DI.toast(card.dataset.stat+" activity selected")));
  $$(".chart-toolbar button").forEach(button=>button.addEventListener("click",()=>{button.parentElement.querySelectorAll("button").forEach(b=>b.classList.remove("active"));button.classList.add("active");DI.toast(button.textContent+" filter applied")}));
  $$(".filter-pills button").forEach(button=>button.addEventListener("click",()=>{button.parentElement.querySelectorAll("button").forEach(b=>b.classList.remove("active"));button.classList.add("active")}));
  const callSearch=$("#callSearch");if(callSearch)callSearch.addEventListener("input",()=>{const q=callSearch.value.toLowerCase();$$(".call-row").forEach(row=>row.hidden=!row.textContent.toLowerCase().includes(q))});
  $$("[data-call-filter]").forEach(b=>b.addEventListener("click",()=>{$$(".call-row").forEach(row=>row.hidden=b.dataset.callFilter==="all"?false:row.dataset.type!==b.dataset.callFilter)}));
  const mediaSearch=$("#mediaSearch");if(mediaSearch)mediaSearch.addEventListener("input",()=>{$$(".gallery-item").forEach(i=>i.hidden=!i.textContent.toLowerCase().includes(mediaSearch.value.toLowerCase()))});
  $$("[data-media-filter]").forEach(b=>b.addEventListener("click",()=>{$$(".gallery-item").forEach(i=>i.hidden=b.dataset.mediaFilter==="all"?false:i.dataset.mediaType!==b.dataset.mediaFilter)}));
  $$("[data-update-filter]").forEach(b=>b.addEventListener("click",()=>{$$(".update-card").forEach(i=>i.hidden=b.dataset.updateFilter==="all"?false:i.dataset.updateState!==b.dataset.updateFilter)}));
  const contactSearch=$(".contact-search");if(contactSearch)contactSearch.addEventListener("input",()=>{$$(".contact").forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(contactSearch.value.toLowerCase()))});
  $$(".contact").forEach(c=>c.addEventListener("click",()=>{$$(".contact").forEach(x=>x.classList.remove("active"));c.classList.add("active");$("#conversationName").textContent=c.querySelector("strong").textContent;$("#conversationStatus").textContent=c.querySelector(".online-dot")?"Online • demonstration contact":"Offline • demonstration contact"}));
  const send=$("#sendMessage"),input=$("#messageInput");if(send&&input)send.addEventListener("click",()=>{if(!input.value.trim())return;const row=document.createElement("div");row.className="message-row outgoing";row.innerHTML=`<div class="bubble">${DI.esc(input.value)}<small>Now ✓</small></div>`;$(".messages").appendChild(row);input.value="";row.scrollIntoView({behavior:"smooth"})});
  $$("[data-setting-tab]").forEach(tab=>tab.addEventListener("click",()=>{$$("[data-setting-tab]").forEach(t=>t.classList.remove("active"));tab.classList.add("active");$$(".settings-section").forEach(s=>s.classList.toggle("active",s.dataset.settingSection===tab.dataset.settingTab))}));
  $$("[data-toggle]").forEach(toggle=>toggle.addEventListener("click",()=>toggle.classList.toggle("active")));
  if($("#settingsSignOut"))$("#settingsSignOut").addEventListener("click",()=>DI.toast("Demonstration sign-out confirmed"));
  if($("#clearPreferences"))$("#clearPreferences").addEventListener("click",()=>{localStorage.removeItem("digitalInsightsPreferences");document.body.classList.remove("dark");DI.toast("Local demonstration preferences cleared")});
}
