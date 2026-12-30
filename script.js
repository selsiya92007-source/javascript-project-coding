const form = document.getElementById("bookingForm");
const result = document.getElementById("result");

const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");

const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

checkin.min = localToday;
checkout.min = localToday;

checkin.addEventListener("change", function () {
    checkout.min = checkin.value;
    checkout.value = "";
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const guests = document.getElementById("guests").value;
    const room = document.getElementById("room");

    const price = Number(room.value);
    const roomName = room.options[room.selectedIndex].text;

    const start = new Date(checkin.value);
    const end = new Date(checkout.value);

    const nights = (end - start) / (1000 * 60 * 60 * 24);

    result.style.display = "block";

    if (!name || nights <= 0) {
        result.className = "error";
        result.textContent =
            "Enter a valid name and check-out date.";
        return;
    }

    const total = nights * price;

    result.className = "success";
    result.textContent =
        "Booking Confirmed!\n" +
        "Guest: " + name + "\n" +
        "Room: " + roomName + "\n" +
        "Guests: " + guests + "\n" +
        "Number of Nights: " + nights + "\n" +
        "Total Amount: ₹" + total;

    result.style.whiteSpace = "pre-line";

    form.reset();
});