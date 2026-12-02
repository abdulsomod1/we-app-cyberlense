let overviewMapInstance=null,historyMapInstance=null;
function initOverviewMap(){
  const el=document.getElementById("overviewMap");
  if(!el||!window.L)return;
  if(overviewMapInstance){overviewMapInstance.remove();overviewMapInstance=null}
  overviewMapInstance=L.map(el,{zoomControl:true}).setView([40.7442,-73.9825],14);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:"&copy; OpenStreetMap contributors",maxZoom:19}).addTo(overviewMapInstance);
  L.circleMarker([40.7442,-73.9825],{radius:8,color:"#fff",weight:3,fillColor:"#18bac7",fillOpacity:1}).addTo(overviewMapInstance).bindPopup("<strong>Demonstration location</strong><br>125 Lexington Avenue");
  setTimeout(()=>overviewMapInstance.invalidateSize(),100);
}
function initHistoryMap(){
  const el=document.getElementById("historyMap");
  if(!el||!window.L)return;
  if(historyMapInstance){historyMapInstance.remove();historyMapInstance=null}
  historyMapInstance=L.map(el,{zoomControl:true}).setView([40.742,-73.988],13);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:"&copy; OpenStreetMap contributors",maxZoom:19}).addTo(historyMapInstance);
  const points=[[40.7442,-73.9825],[40.7495,-73.9879],[40.7536,-73.9832],[40.7419,-74.0048],[40.7308,-73.9973]];
  points.forEach((p,i)=>L.circleMarker(p,{radius:i===0?8:6,color:"#fff",weight:2,fillColor:i===0?"#18bac7":"#f39c3d",fillOpacity:1}).addTo(historyMapInstance).bindPopup("Demonstration location "+(i+1)));
  L.polyline(points,{color:"#18bac7",weight:3,dashArray:"5 7",opacity:.75}).addTo(historyMapInstance);
  setTimeout(()=>historyMapInstance.invalidateSize(),100);
}

let previewList=[],previewIndex=0;
function openPreview(src){
  previewList=$$("[data-preview]").map(el=>el.dataset.preview).filter(Boolean);
  previewIndex=Math.max(0,previewList.indexOf(src));
  $("#modalImage").src=src;
  $("#imageModal").classList.add("open");
  document.body.style.overflow="hidden";
}
function closePreview(){ $("#imageModal").classList.remove("open");document.body.style.overflow="" }
function movePreview(delta){if(!previewList.length)return;previewIndex=(previewIndex+delta+previewList.length)%previewList.length;$("#modalImage").src=previewList[previewIndex]}
$("#modalClose").addEventListener("click",closePreview);
$("#modalPrev").addEventListener("click",()=>movePreview(-1));
$("#modalNext").addEventListener("click",()=>movePreview(1));
$("#imageModal").addEventListener("click",e=>{if(e.target===e.currentTarget)closePreview()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closePreview();if(e.key==="ArrowRight")movePreview(1);if(e.key==="ArrowLeft")movePreview(-1)});
