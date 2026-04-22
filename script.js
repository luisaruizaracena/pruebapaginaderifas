// ===== CONTADOR REGRESIVO =====
const targetDate = new Date("2026-05-30T23:59:59").getTime();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();

// ===== CALCULO DE BOLETOS =====
const qtyInput = document.getElementById("qty");
const ticketQty = document.getElementById("ticketQty");
const totalPrice = document.getElementById("totalPrice");
const ticketPrice = document.getElementById("ticketPrice");

const pricePerTicket = 200;

function updateSummary() {
  let qty = parseInt(qtyInput.value) || 1;

  if (qty < 1) qty = 1;
  qtyInput.value = qty;

  ticketQty.textContent = qty;
  ticketPrice.textContent = pricePerTicket;
  totalPrice.textContent = qty * pricePerTicket;
}

qtyInput.addEventListener("input", updateSummary);
updateSummary();

// ===== BOTONES DE PAQUETES =====
const packageButtons = document.querySelectorAll(".select-package");

packageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const qty = button.dataset.qty;
    qtyInput.value = qty;
    updateSummary();

    document.getElementById("comprar").scrollIntoView({
      behavior: "smooth"
    });
  });
});

// ===== FAQ =====
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});

// ===== FORMULARIO + MODAL =====
const raffleForm = document.getElementById("raffleForm");
const successModal = document.getElementById("successModal");
const closeModal = document.getElementById("closeModal");

raffleForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const payment = document.getElementById("payment").value;

  if (!name || !phone || !email || !payment) {
    alert("Por favor completa todos los campos.");
    return;
  }

  successModal.classList.add("show");
  raffleForm.reset();
  qtyInput.value = 1;
  updateSummary();
});

closeModal.addEventListener("click", () => {
  successModal.classList.remove("show");
});

window.addEventListener("click", (e) => {
  if (e.target === successModal) {
    successModal.classList.remove("show");
  }
});