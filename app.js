document.getElementById("risk-form").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("risk-results").classList.remove("hidden");
  window.scrollTo({ top: document.getElementById("risk-results").offsetTop, behavior: "smooth" });
});
