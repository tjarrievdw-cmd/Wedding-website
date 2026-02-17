const weddingConfig = {
  coupleNames: "Olivia & Daniel",
  weddingDateISO: "2026-06-14T17:00:00",
  weddingDateText: "Saturday · 14 June 2026",
  locationHero: "Finca Comassema, Mallorca",
  ceremonyTime: "5:00 PM",
  ceremonyLocation: "Finca Gardens, Mallorca",
  receptionTime: "7:00 PM",
  receptionLocation: "Courtyard Dinner & Dancing",
  rsvpEmail: "tjarrie.vdw@gmail.com",
  rsvpSubject: "RSVP Test",
  footerText: "With love, Olivia & Daniel"
};

const el = (id) => document.getElementById(id);

el("couple-names").textContent = weddingConfig.coupleNames;
el("wedding-date-display").textContent = weddingConfig.weddingDateText;
el("hero-location").textContent = weddingConfig.locationHero;
el("ceremony-time").textContent = weddingConfig.ceremonyTime;
el("ceremony-location").textContent = weddingConfig.ceremonyLocation;
el("reception-time").textContent = weddingConfig.receptionTime;
el("reception-location").textContent = weddingConfig.receptionLocation;
el("footer-text").textContent = weddingConfig.footerText;

function updateCountdown() {
  const target = new Date(weddingConfig.weddingDateISO).getTime();
  const now = Date.now();
  const diff = Math.max(target - now, 0);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  el("days").textContent = String(days).padStart(2, "0");
  el("hours").textContent = String(hours).padStart(2, "0");
  el("minutes").textContent = String(minutes).padStart(2, "0");
  el("seconds").textContent = String(seconds).padStart(2, "0");
}

function setupRsvpForm() {
  const form = el("rsvp-form");
  const status = el("rsvp-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const guestName = el("guest-name").value.trim();
    const guestEmail = el("guest-email").value.trim();
    const attendance = el("attendance").value;
    const guestCount = el("guest-count").value.trim();
    const dietary = el("dietary").value.trim() || "None";
    const guestMessage = el("guest-message").value.trim() || "No message provided";

    if (!guestName || !guestEmail || !attendance || !guestCount) {
      status.textContent = "Please complete all required RSVP fields.";
      return;
    }

    const mailBody = [
      `Name: ${guestName}`,
      `Email: ${guestEmail}`,
      `Attendance: ${attendance}`,
      `Number of Guests: ${guestCount}`,
      `Dietary Requirements: ${dietary}`,
      "",
      "Message:",
      guestMessage
    ].join("\n");

    const mailtoUrl = `mailto:${encodeURIComponent(weddingConfig.rsvpEmail)}?subject=${encodeURIComponent(
      weddingConfig.rsvpSubject
    )}&body=${encodeURIComponent(mailBody)}`;

    window.location.href = mailtoUrl;
    status.textContent = `Opening your email app to send RSVP to ${weddingConfig.rsvpEmail}.`;
  });

  form.addEventListener("reset", () => {
    status.textContent = "Form cleared.";
  });
}

updateCountdown();
setInterval(updateCountdown, 1000);
setupRsvpForm();
