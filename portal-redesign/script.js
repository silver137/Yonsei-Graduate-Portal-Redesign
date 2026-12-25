// Tabs and submenu lists //
const tabs = document.querySelectorAll(".tab");
const lists = document.querySelectorAll(".submenu-list");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    lists.forEach((l) => l.classList.remove("active"));

    tab.classList.add("active");
    const target = document.getElementById(`panel-${tab.dataset.tab}`);
    if (target) target.classList.add("active");
  });
});

// highlight clicked menu item (gold), update detail card //
const detailTitle = document.getElementById("detail-title");
const detailDesc = document.getElementById("detail-desc");

document.querySelectorAll(".submenu-list a").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll(".submenu-list a").forEach((a) => {
      a.classList.remove("selected");
    });
    link.classList.add("selected");

    detailTitle.textContent = link.textContent;
    detailDesc.textContent =
      "Prototype view for this menu item. In the live Yonsei portal, this opens the corresponding form or status table.";
  });
});

// close popup banners //
document.querySelectorAll(".banner-close").forEach((button) => {
  button.addEventListener("click", () => {
    const popup = button.closest(".alert-banner, .popup, .modal");
    if (popup) {
      popup.style.display = "none";
    }
  });
});

// session timer countdown //
const timerEl = document.getElementById("session-timer");
let timeLeft = 59 * 60 + 59; // 59:59
let warningShown = false;

if (timerEl) {
  setInterval(() => {
    if (timeLeft <= 0) return;
    timeLeft--;

    const mins = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    const secs = String(timeLeft % 60).padStart(2, "0");
    timerEl.textContent = `${mins}:${secs}`;

    // warning at 10:00 remaining
    if (timeLeft === 600 && !warningShown) {
      warningShown = true;
      const extend = confirm(
        "Your session will expire in 10 minutes. Click OK to extend your session.",
      );
      if (extend) {
        timeLeft = 59 * 60 + 59;
        warningShown = false;
      }
    }
  }, 1000);
}
// Clickable star button to every item //
document.querySelectorAll(".submenu-list li").forEach((li) => {
  const star = document.createElement("button");
  star.className = "star-btn";
  star.textContent = "☆";
  star.onclick = () => {
    const on = li.classList.toggle("starred");
    star.textContent = on ? "★" : "☆";
  };
  li.append(star);
});

// switch menues //
document.querySelectorAll(".toggle-btn").forEach((btn) => {
  btn.onclick = () => {
    document
      .querySelectorAll(".toggle-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document.body.classList.toggle(
      "my-menu-mode",
      btn.textContent.trim() === "My Menu",
    );
  };
});
