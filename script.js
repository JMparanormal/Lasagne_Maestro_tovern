// Lasagne Maestro — prirodzené bistro/tavernička
// Zmeň na reálne WhatsApp číslo bez pluska a medzier, napr. 421911710075
const WHATSAPP_PHONE = "421900000000";

const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const reservationForm = document.querySelector("[data-reservation-form]");
const yearEl = document.querySelector("[data-year]");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

window.addEventListener("scroll", () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 20);
});

navToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

function formatDateForMessage(dateValue) {
  if (!dateValue) return "";
  const date = new Date(`${dateValue}T00:00:00`);
  return new Intl.DateTimeFormat("sk-SK", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

reservationForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(reservationForm);
  const name = data.get("name") || "";
  const phone = data.get("phone") || "";
  const date = formatDateForMessage(data.get("date"));
  const time = data.get("time") || "";
  const people = data.get("people") || "";
  const place = data.get("place") || "";
  const note = data.get("note") || "Bez poznámky";

  const message = [
    "Dobrý deň, rád/rada by som si rezervoval/a stôl v Lasagne Maestro.",
    `Meno: ${name}`,
    `Telefón: ${phone}`,
    `Dátum: ${date}`,
    `Čas: ${time}`,
    `Počet osôb: ${people}`,
    `Miesto: ${place}`,
    `Poznámka: ${note}`,
  ].join("\n");

  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
