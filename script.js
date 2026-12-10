const DB_KEYS = { bookings:"coserve_bookings", providers:"coserve_providers", feedback:"coserve_feedback", profile:"coserve_profile" };
const readData = key => { try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; } };
const saveData = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const byId = id => document.getElementById(id);
const showToast = message => {
  byId("toastText").textContent = message;
  bootstrap.Toast.getOrCreateInstance(byId("appToast")).show();
};
const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
byId("bookingDate").min = localDate;

byId("serviceSearch").addEventListener("input", event => {
  const query = event.target.value.trim().toLowerCase();
  let visible = 0;
  document.querySelectorAll(".service-item").forEach(card => {
    const match = (card.dataset.search + " " + card.innerText).toLowerCase().includes(query);
    card.classList.toggle("d-none", !match);
    if (match) visible++;
  });
  byId("noServices").classList.toggle("d-none", visible !== 0);
});

document.querySelectorAll(".book-service").forEach(button => {
  button.addEventListener("click", () => {
    byId("bookingService").value = button.dataset.service;
    bootstrap.Modal.getOrCreateInstance(byId("bookingModal")).show();
  });
});

byId("bookingForm").addEventListener("submit", event => {
  event.preventDefault();
  const booking = {
    id: "CS" + Date.now().toString().slice(-7),
    service: byId("bookingService").value,
    customer: byId("customerName").value.trim(),
    phone: byId("customerPhone").value.trim(),
    address: byId("customerAddress").value.trim(),
    date: byId("bookingDate").value,
    notes: byId("bookingNotes").value.trim(),
    status: "Pending",
    createdAt: new Date().toLocaleString()
  };
  const bookings = readData(DB_KEYS.bookings);
  bookings.unshift(booking);
  saveData(DB_KEYS.bookings, bookings);
  event.target.reset();
  bootstrap.Modal.getOrCreateInstance(byId("bookingModal")).hide();
  showToast("Your demo booking request was saved.");
  renderDashboard();
});

byId("providerForm").addEventListener("submit", event => {
  event.preventDefault();
  const provider = {
    id: "PR" + Date.now().toString().slice(-7),
    name: byId("providerName").value.trim(),
    phone: byId("providerPhone").value.trim(),
    skill: byId("providerSkill").value,
    area: byId("providerArea").value.trim(),
    status: "Pending review",
    createdAt: new Date().toLocaleString()
  };
  const providers = readData(DB_KEYS.providers);
  providers.unshift(provider);
  saveData(DB_KEYS.providers, providers);
  event.target.reset();
  bootstrap.Modal.getOrCreateInstance(byId("providerModal")).hide();
  showToast("Provider registration saved in this browser.");
  renderDashboard();
});

byId("authForm").addEventListener("submit", event => {
  event.preventDefault();
  const profile = { name: byId("authName").value.trim(), email: byId("authEmail").value.trim() };
  localStorage.setItem(DB_KEYS.profile, JSON.stringify(profile));
  event.target.reset();
  bootstrap.Modal.getOrCreateInstance(byId("authModal")).hide();
  showToast("Demo profile saved. Welcome, " + profile.name + "!");
});

byId("dashboardNav").addEventListener("click", () => {
  renderDashboard();
  bootstrap.Modal.getOrCreateInstance(byId("dashboardModal")).show();
});

byId("feedbackForm").addEventListener("submit", event => {
  event.preventDefault();
  const feedback = {
    name: byId("feedbackName").value.trim(),
    rating: byId("feedbackRating").value,
    message: byId("feedbackText").value.trim(),
    date: new Date().toLocaleDateString()
  };
  const items = readData(DB_KEYS.feedback);
  items.unshift(feedback);
  saveData(DB_KEYS.feedback, items);
  event.target.reset();
  showToast("Thank you for your feedback.");
  renderDashboard();
});

byId("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  byId("contactFeedback").textContent = "Thank you! This demo form has been submitted locally.";
  event.target.reset();
});

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
  })[char]);
}
function renderDashboard() {
  const bookings = readData(DB_KEYS.bookings);
  const providers = readData(DB_KEYS.providers);
  const feedback = readData(DB_KEYS.feedback);
  byId("bookingCount").textContent = bookings.length;
  byId("providerCount").textContent = providers.length;
  byId("feedbackCount").textContent = feedback.length;

  byId("dashboardBookings").innerHTML = bookings.length ? `
    <table class="table table-bordered align-middle"><thead><tr><th>ID</th><th>Customer</th><th>Service</th><th>Date</th><th>Status</th></tr></thead><tbody>
    ${bookings.map(item => `<tr><td>${escapeHTML(item.id)}</td><td>${escapeHTML(item.customer)}<br><small>${escapeHTML(item.phone)}</small></td><td>${escapeHTML(item.service)}</td><td>${escapeHTML(item.date)}</td><td><select class="form-select form-select-sm status-select booking-status" data-id="${escapeHTML(item.id)}"><option ${item.status==="Pending"?"selected":""}>Pending</option><option ${item.status==="Accepted"?"selected":""}>Accepted</option><option ${item.status==="Completed"?"selected":""}>Completed</option><option ${item.status==="Cancelled"?"selected":""}>Cancelled</option></select></td></tr>`).join("")}
    </tbody></table>` : `<p class="text-secondary small">No service requests yet. Try submitting a booking from the Services section.</p>`;

  byId("dashboardProviders").innerHTML = providers.length ? `
    <table class="table table-bordered align-middle"><thead><tr><th>Name</th><th>Skill</th><th>Phone</th><th>Area</th><th>Review status</th></tr></thead><tbody>
    ${providers.map(item => `<tr><td>${escapeHTML(item.name)}</td><td>${escapeHTML(item.skill)}</td><td>${escapeHTML(item.phone)}</td><td>${escapeHTML(item.area)}</td><td>${escapeHTML(item.status)}</td></tr>`).join("")}
    </tbody></table>` : `<p class="text-secondary small">No provider registrations yet.</p>`;

  byId("dashboardFeedback").innerHTML = feedback.length ? `
    <table class="table table-bordered align-middle"><thead><tr><th>Name</th><th>Rating</th><th>Feedback</th><th>Date</th></tr></thead><tbody>
    ${feedback.map(item => `<tr><td>${escapeHTML(item.name)}</td><td>${"★".repeat(Number(item.rating))}</td><td>${escapeHTML(item.message)}</td><td>${escapeHTML(item.date)}</td></tr>`).join("")}
    </tbody></table>` : `<p class="text-secondary small">No feedback submitted yet.</p>`;

  document.querySelectorAll(".booking-status").forEach(select => {
    select.addEventListener("change", () => {
      const updated = readData(DB_KEYS.bookings).map(item => item.id === select.dataset.id ? {...item, status:select.value} : item);
      saveData(DB_KEYS.bookings, updated);
      showToast("Booking status updated.");
    });
  });
}

byId("clearDemo").addEventListener("click", () => {
  if (!confirm("Delete all CoServe demo bookings, providers and feedback from this browser?")) return;
  [DB_KEYS.bookings, DB_KEYS.providers, DB_KEYS.feedback, DB_KEYS.profile].forEach(key => localStorage.removeItem(key));
  renderDashboard();
  showToast("Demo data cleared.");
});

renderDashboard();
