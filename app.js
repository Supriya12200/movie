const bookingForm = document.querySelector("#booking-form");
const bookingMessage = document.querySelector("#booking-message");

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  bookingMessage.textContent = "";

  const formData = new FormData(bookingForm);
  const checkin = formData.get("checkin");
  const checkout = formData.get("checkout");

  if (new Date(`${checkout}T00:00:00`) <= new Date(`${checkin}T00:00:00`)) {
    bookingMessage.textContent = "Check-out must be after check-in.";
    return;
  }

  bookingMessage.textContent =
    `Thanks, ${formData.get("name")}! Your request for ${formData.get("guests")} ` +
    `guest(s), ${checkin} to ${checkout}, is ready for confirmation.`;
});
