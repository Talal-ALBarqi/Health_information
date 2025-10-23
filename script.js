// --- Global visitor counter using countapi.xyz ---
fetch('https://api.countapi.xyz/hit/health-info-site/visits')
  .then(res => res.json())
  .then(data => {
    document.getElementById("visit-count").textContent = data.value;
  });

// --- Load health info from localStorage ---
window.onload = () => {
  const infoContainer = document.getElementById("info-container");
  const healthData = JSON.parse(localStorage.getItem("healthInfo") || "[]");

  if (healthData.length === 0) {
    infoContainer.innerHTML = "<p>No health information yet. Check back later!</p>";
  } else {
    healthData.forEach(item => {
      const div = document.createElement("div");
      div.className = "info-card";
      div.innerHTML = `<h3>${item.title}</h3><p>${item.content}</p>`;
      infoContainer.appendChild(div);
    });
  }
};
