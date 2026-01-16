// show form
document.getElementById("openForm").onclick = () => {
  document.getElementById("bookingForm").style.display = "block";
};

// submit form
document.getElementById("bookingForm").onsubmit = (e) => {
  e.preventDefault();

  const booking = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    place: document.getElementById("place").value,
    message: document.getElementById("message").value,
    date: new Date().toLocaleString()
  };

  // get existing bookings
  let bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
  bookings.push(booking);

  // save back
  localStorage.setItem("bookings", JSON.stringify(bookings));

  alert("Booking saved!");
  document.getElementById("bookingForm").reset();
  renderBookings();
};

// render bookings
function renderBookings() {
  const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
  const list = document.getElementById("bookingsList");
  list.innerHTML = "";
  bookings.forEach((b, i) => {
    const li = document.createElement("li");
    li.textContent = `${i+1}. ${b.name} (${b.email}) - ${b.place} - ${b.date}`;
    list.appendChild(li);
  });
}

// render on page load
renderBookings();
