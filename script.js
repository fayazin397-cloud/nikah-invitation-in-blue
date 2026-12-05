
// Islamic Nikah Invitation Website

const RSVP_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyqIkywCq2LXHHYpqvEcWJUStVHT7Sg4T9PyLoFBT5NJrtRUZhFNG0A7wQTRSTekj_3/exec";

document.addEventListener("DOMContentLoaded", () => {

  // Smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(event) {
      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // Scroll reveal animation
  const sections = document.querySelectorAll("section");

  sections.forEach(section => {
    section.classList.add("reveal");
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, {
    threshold: 0.12
  });

  sections.forEach(section => observer.observe(section));

  // Footer year
  const footer = document.querySelector("footer");

  if (footer) {
    footer.innerHTML += " © " + new Date().getFullYear();
  }

  // RSVP submission to private Google Sheet
  const rsvpForm = document.getElementById("rsvpForm");

  if (rsvpForm) {
    rsvpForm.addEventListener("submit", async function(event) {
      event.preventDefault();

      const name = document.getElementById("guestName").value.trim();
      const guests = document.getElementById("guestCount").value;

      const selectedAttendance = document.querySelector(
        'input[name="attendance"]:checked'
      );

      if (!selectedAttendance) {
        alert("Please select your attendance.");
        return;
      }

      const attendance = selectedAttendance.value;
      const submitButton = rsvpForm.querySelector(
        'button[type="submit"]'
      );

      const originalText = submitButton.textContent;

      submitButton.disabled = true;
      submitButton.textContent = "Submitting...";

      const formData = new URLSearchParams();

      formData.append("guestName", name);
      formData.append("guestCount", guests);
      formData.append("attendance", attendance);

      try {
        await fetch(RSVP_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          body: formData
        });

        // The no-cors response cannot confirm spreadsheet insertion.
        // This message confirms that the browser sent the request.
        let status = document.getElementById("rsvp-status");

        if (!status) {
          status = document.createElement("p");
          status.id = "rsvp-status";
          status.setAttribute("role", "status");
          rsvpForm.appendChild(status);
        }

        status.textContent =
          "Your response has been sent. JazakAllah Khair! 💚";

        rsvpForm.reset();

      } catch (error) {
        alert(
          "We could not send your response. Please check your internet connection and try again."
        );

        console.error("RSVP submission error:", error);

      } finally {
        submitButton.disabled = false;
        submitButton.textContent = originalText;
      }
    });
  }

  console.log("Nikah invitation website is ready!");
});


// Share invitation on WhatsApp

function shareInvitation() {

  const message =
    "Assalamu Alaikum!\n\n" +
    "You are cordially invited to the Nikah of\n" +
    "G. Anuwar Malik & B. Heena Kousar.\n\n" +
    "Nikah: 27 December 2026, 12:30 PM\n" +
    "Walima: 28 December 2026, 1:30 PM\n\n" +
    "We look forward to your presence.\n\n" +
    window.location.href;

  const whatsappURL =
    "https://wa.me/?text=" + encodeURIComponent(message);

  window.open(whatsappURL, "_blank");
}


// Nikah countdown - Indian Standard Time

const nikahDate = new Date(
  "2026-12-27T12:30:00+05:30"
).getTime();

function updateNikahCountdown() {

  const now = Date.now();
  const difference = nikahDate - now;

  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");
  const messageElement = document.getElementById("countdown-message");

  if (!daysElement || !hoursElement ||
      !minutesElement || !secondsElement) {
    return;
  }

  if (difference <= 0) {

    [daysElement, hoursElement, minutesElement, secondsElement]
      .forEach(element => element.textContent = "00");

    if (messageElement) {
      messageElement.textContent =
        "Alhamdulillah! The Nikah day has arrived.";
    }

    return;
  }

  const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  );

  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  );

  const seconds = Math.floor(
    (difference / 1000) % 60
  );

  daysElement.textContent = days;
  hoursElement.textContent = String(hours).padStart(2, "0");
  minutesElement.textContent = String(minutes).padStart(2, "0");
  secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateNikahCountdown();
setInterval(updateNikahCountdown, 1000);


// English, Kannada and Urdu language selector

const translations = {

  en: {
    invitation: "You Are Invited",
    families: "Two Families, One Celebration",
    events: "Our Wedding Celebrations",
    nikah: "The Nikah",
    walima: "Walima / Reception",
    venue: "Find Our Venues",
    dua: "Our Dua",
    closing: "Thank You"
  },

  kn: {
    invitation: "ನಿಮಗೆ ಆತ್ಮೀಯ ಆಹ್ವಾನ",
    families: "ಎರಡು ಕುಟುಂಬಗಳು, ಒಂದು ಸಂಭ್ರಮ",
    events: "ನಮ್ಮ ವಿವಾಹ ಸಂಭ್ರಮ",
    nikah: "ನಿಕಾಹ್ ಸಮಾರಂಭ",
    walima: "ವಲೀಮಾ / ಆರತಕ್ಷತೆ",
    venue: "ವಿವಾಹ ಸ್ಥಳಗಳು",
    dua: "ನಮ್ಮ ಪ್ರಾರ್ಥನೆ",
    closing: "ಧನ್ಯವಾದಗಳು"
  },

  ur: {
    invitation: "آپ کو دعوت دی جاتی ہے",
    families: "دو خاندان، ایک خوشی",
    events: "ہماری شادی کی تقریبات",
    nikah: "نکاح کی تقریب",
    walima: "ولیمہ / استقبالیہ",
    venue: "تقریبات کے مقامات",
    dua: "ہماری دعا",
    closing: "شکریہ"
  }
};


function changeLanguage(language) {

  const t = translations[language];

  if (!t) return;

  const setText = (selector, value) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = value;
  };

  setText("#invitation h2", t.invitation);
  setText("#families h2", t.families);
  setText("#events h2", t.events);

  const eventCards = document.querySelectorAll(
    "#events .event-card"
  );

  if (eventCards[1]) {
    const heading = eventCards[1].querySelector("h3");
    if (heading) heading.textContent = t.nikah;
  }

  if (eventCards[2]) {
    const heading = eventCards[2].querySelector("h3");
    if (heading) heading.textContent = t.walima;
  }

  setText("#location h2", t.venue);
  setText("#blessings h2", t.dua);
  setText("#closing h2", t.closing);

  document.documentElement.lang = language;
  document.documentElement.dir = "ltr";
}
