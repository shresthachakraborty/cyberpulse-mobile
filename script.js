
const scanButton = document.getElementById("scanButton");
const scanStatus = document.getElementById("scanStatus");
const detailsPanel = document.getElementById("detailsPanel");

let scanHistory = JSON.parse(
  localStorage.getItem("cyberpulseHistory") || "[]"
);

const pages = {
  home: {
    title: "Welcome to Cyberpulse",
    description: "Your personal security dashboard is ready."
  },

  privacy: {
    title: "Privacy Center",
    description:
      "Privacy awareness checklist:\n\n" +
      "• Review your phone's app permissions.\n" +
      "• Use a screen lock.\n" +
      "• Keep Android updated.\n" +
      "• Avoid sharing sensitive information.\n" +
      "• Review your browser privacy settings."
  },

  apps: {
    title: "App Security",
    description:
      "Learn how to review app permissions:\n\n" +
      "1. Open Android Settings.\n" +
      "2. Select Privacy or Security & privacy.\n" +
      "3. Open Permission Manager.\n" +
      "4. Review camera, microphone and location access.\n\n" +
      "This dashboard cannot inspect your installed apps."
  },

  network: {
    title: "Network Guard",
    description:
      "Network safety checklist:\n\n" +
      "• Prefer trusted Wi-Fi networks.\n" +
      "• Avoid sensitive activity on unknown public Wi-Fi.\n" +
      "• Turn off Wi-Fi when you do not need it.\n" +
      "• Check that websites use HTTPS.\n\n" +
      "This is an educational checklist, not a live network scanner."
  },

  activity: {
    title: "Activity Log",
    description: "Your recent demo scan activity will appear here."
  }
};

function showPage(page) {
  const data = pages[page];

  if (!data) return;

  detailsPanel.innerHTML = `
    <p class="eyebrow">SECURITY INFORMATION</p>
    <h3>${data.title}</h3>
    <p class="details-description"></p>
  `;

  detailsPanel.querySelector(".details-description")
    .textContent = data.description;

  if (page === "activity") {
    const history = scanHistory.length
      ? scanHistory.map(item => `• ${item}`).join("\n")
      : "No scans recorded yet.";

    detailsPanel.querySelector(".details-description")
      .textContent = history;
  }

  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === page
    );
  });
}

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

scanButton.addEventListener("click", () => {
  scanButton.disabled = true;
  scanButton.textContent = "SCANNING...";

  scanStatus.textContent = "Running educational demo checks...";

  let progress = 0;

  const messages = [
    "Checking demo security status...",
    "Reviewing privacy checklist...",
    "Checking network safety reminders...",
    "Preparing demo report..."
  ];

  let step = 0;

  const scanTimer = setInterval(() => {
    scanStatus.textContent = messages[step];
    step++;

    if (step >= messages.length) {
      clearInterval(scanTimer);

      const now = new Date().toLocaleString();

      scanHistory.unshift(now);
      scanHistory = scanHistory.slice(0, 10);

      localStorage.setItem(
        "cyberpulseHistory",
        JSON.stringify(scanHistory)
      );

      scanStatus.textContent =
        "Demo scan completed. No real device scan was performed.";

      scanButton.textContent = "SCAN AGAIN";
      scanButton.disabled = false;
    }
  }, 900);
});

showPage("home");

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .catch(error => console.log("Service worker registration failed:", error));
  });
}
