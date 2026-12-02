const pageNames = {
  overview:"Overview", communication:"Communication Insights", calls:"Call History",
  media:"Media Gallery", updates:"Social Updates", locations:"Location History",
  screen:"Screen Records", device:"Device Information", analytics:"Activity Analytics", settings:"Settings"
};

function setActivePage(page) {
  $$(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.page === page));
  $$(".bottom-nav button").forEach(item => item.classList.toggle("active", item.dataset.page === page));
  $$(".sidebar").forEach(el => el.classList.remove("open"));
  document.dispatchEvent(new CustomEvent("pagechange", { detail:{ page } }));
  window.scrollTo({ top:0, behavior:"smooth" });
}

document.addEventListener("click", event => {
  const target = event.target.closest("[data-page]");
  if (!target) return;
  event.preventDefault();
  setActivePage(target.dataset.page);
});

$("#menuToggle").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
document.addEventListener("click", event => {
  if (window.innerWidth > 760) return;
  if (!event.target.closest(".sidebar") && !event.target.closest("#menuToggle")) $("#sidebar").classList.remove("open");
});

window.addEventListener("DOMContentLoaded", () => setActivePage("overview"));
