const weddingDate = new Date("2026-08-09T10:00:00+05:30");
const fields = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
};

function pad(value) {
  return String(value).padStart(2, "0");
}

function updateCountdown() {
  const remaining = Math.max(0, weddingDate.getTime() - Date.now());
  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  fields.days.textContent = pad(days);
  fields.hours.textContent = pad(hours);
  fields.minutes.textContent = pad(minutes);
  fields.seconds.textContent = pad(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

document.getElementById("shareButton").addEventListener("click", async () => {
  const text = "Swaliha & Ruwais invite you to their wedding on August 9, 2026 at Kunjiporayil, Kuttiady.";

  if (navigator.share) {
    await navigator.share({
      title: "Swaliha & Ruwais Wedding Invitation",
      text,
      url: window.location.href,
    });
    return;
  }

  await navigator.clipboard.writeText(`${text} ${window.location.href}`);
  const button = document.getElementById("shareButton");
  button.textContent = "Invitation Copied";
  window.setTimeout(() => {
    button.textContent = "Share Invitation";
  }, 2200);
});
