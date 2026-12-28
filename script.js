
const events = [
    {
        id: 1,
        name: "Music Festival",
        date: "2027-01-15",
        venue: "City Auditorium",
        price: 500
    },
    {
        id: 2,
        name: "Tech Conference",
        date: "2027-01-20",
        venue: "Convention Center",
        price: 800
    },
    {
        id: 3,
        name: "Comedy Night",
        date: "2027-02-05",
        venue: "Grand Theatre",
        price: 300
    },
    {
        id: 4,
        name: "Art Exhibition",
        date: "2027-02-12",
        venue: "Art Gallery",
        price: 200
    }
];

let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

function displayEvents() {
    const search = document.getElementById("search").value.toLowerCase();
    const eventList = document.getElementById("eventList");

    const filtered = events.filter(event =>
        event.name.toLowerCase().includes(search) ||
        event.venue.toLowerCase().includes(search)
    );

    eventList.innerHTML = "";

    if (filtered.length === 0) {
        eventList.innerHTML = "<p>No events found.</p>";
        return;
    }

    filtered.forEach(event => {
        eventList.innerHTML += `
            <div class="event-card">
                <h3>${event.name}</h3>
                <p><strong>Date:</strong> ${event.date}</p>
                <p><strong>Venue:</strong> ${event.venue}</p>
                <p><strong>Ticket Price:</strong> ₹${event.price}</p>
                <button onclick="bookTicket(${event.id})">
                    Book Ticket
                </button>
            </div>
        `;
    });
}

function bookTicket(id) {
    const event = events.find(item => item.id === id);
    const quantity = Number(prompt("Enter number of tickets:"));

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
        alert("Please enter a valid quantity (1 to 10).");
        return;
    }

    const booking = {
        bookingId: Date.now(),
        eventName: event.name,
        quantity: quantity,
        total: event.price * quantity
    };

    bookings.push(booking);
    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("Booking confirmed successfully!");
    displayBookings();
}

function displayBookings() {
    const bookingList = document.getElementById("bookingList");
    bookingList.innerHTML = "";

    if (bookings.length === 0) {
        bookingList.innerHTML = "<p>No bookings yet.</p>";
        return;
    }

    bookings.forEach(booking => {
        bookingList.innerHTML += `
            <div class="booking">
                <h3>${booking.eventName}</h3>
                <p>Tickets: ${booking.quantity}</p>
                <p>Total: ₹${booking.total}</p>
                <button onclick="cancelBooking(${booking.bookingId})">
                    Cancel Booking
                </button>
            </div>
        `;
    });
}

function cancelBooking(id) {
    bookings = bookings.filter(item => item.bookingId !== id);
    localStorage.setItem("bookings", JSON.stringify(bookings));
    displayBookings();
}

displayEvents();
displayBookings();
