document.addEventListener("DOMContentLoaded",()=>{
  const saved=localStorage.getItem("digitalInsightsPreferences");
  if(saved==="dark")document.body.classList.add("dark");
});

$("#notificationButton").addEventListener("click",e=>{
  e.stopPropagation();
  $("#notificationDropdown").classList.toggle("open");
  $("#profileDropdown").classList.remove("open");
});
$("#profileButton").addEventListener("click",e=>{
  e.stopPropagation();
  $("#profileDropdown").classList.toggle("open");
  $("#notificationDropdown").classList.remove("open");
});
document.addEventListener("click",e=>{
  if(!e.target.closest(".action-wrap")){
    $("#notificationDropdown").classList.remove("open");
    $("#profileDropdown").classList.remove("open");
  }
});
$("#markRead").addEventListener("click",()=>{
  $$(".notification-dot").forEach(d=>d.style.display="none");
  $$(".notification-item").forEach(i=>i.style.opacity=".55");
  DI.toast("Notifications marked as read");
});
$("#signOut").addEventListener("click",()=>DI.toast("Demonstration sign-out confirmed"));

document.addEventListener("click",e=>{
  if(e.target.closest("#themeToggle")){
    setTimeout(()=>{
      const active=e.target.closest("#themeToggle").classList.contains("active");
      document.body.classList.toggle("dark",active);
      localStorage.setItem("digitalInsightsPreferences",active?"dark":"light");
      DI.toast(active?"Dark mode enabled":"Light mode enabled");
    },0);
  }
});
