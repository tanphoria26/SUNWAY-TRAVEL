// Booking.js - Handle booking form functionality

// Get package details from URL parameters
const urlParams = new URLSearchParams(window.location.search);
const packageData = {
    name: urlParams.get('package') || '',
    location: urlParams.get('location') || '',
    price: parseInt(urlParams.get('price')) || 0,
    duration: urlParams.get('duration') || '',
    features: urlParams.get('features') || ''
};

// Populate package summary
document.addEventListener('DOMContentLoaded', function () {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('travelDate').setAttribute('min', today);

    // Populate summary
    document.getElementById('summaryPackage').textContent = packageData.name;
    document.getElementById('summaryLocation').textContent = packageData.location;
    document.getElementById('summaryDuration').textContent = packageData.duration;
    document.getElementById('summaryFeatures').textContent = packageData.features;
    document.getElementById('summaryPrice').textContent = `RM ${packageData.price.toLocaleString()}`;

    // Update total when travelers change
    const travelersInput = document.getElementById('travelers');
    travelersInput.addEventListener('input', updateTotal);

    // Initial total calculation
    updateTotal();

    // Handle form submission
    document.getElementById('bookingForm').addEventListener('submit', handleBookingSubmit);
});

function updateTotal() {
    const travelers = parseInt(document.getElementById('travelers').value) || 1;
    const total = packageData.price * travelers;

    document.getElementById('summaryTravelers').textContent = travelers;
    document.getElementById('summaryTotal').textContent = `RM ${total.toLocaleString()}`;
}

function handleBookingSubmit(e) {
    e.preventDefault();

    // Get form data
    const formData = {
        bookingId: generateBookingId(),
        packageName: packageData.name,
        packageLocation: packageData.location,
        packagePrice: packageData.price,
        packageDuration: packageData.duration,
        packageFeatures: packageData.features,
        customerName: document.getElementById('customerName').value,
        customerEmail: document.getElementById('customerEmail').value,
        customerPhone: document.getElementById('customerPhone').value,
        customerAddress: document.getElementById('customerAddress').value,
        travelDate: document.getElementById('travelDate').value,
        travelers: parseInt(document.getElementById('travelers').value),
        totalAmount: packageData.price * parseInt(document.getElementById('travelers').value),
        specialRequests: document.getElementById('specialRequests').value,
        status: 'pending',
        bookingDate: new Date().toISOString()
    };

    // Save to localStorage
    saveBooking(formData);

    // Show success message
    document.getElementById('successMessage').classList.add('show');

    // Redirect to my-bookings after 2 seconds
    setTimeout(() => {
        window.location.href = 'my-bookings.html';
    }, 2000);
}

function generateBookingId() {
    const date = new Date();
    const dateStr = date.toISOString().split('T')[0].replace(/-/g, '');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `BK-${dateStr}-${random}`;
}

function saveBooking(bookingData) {
    // Get existing bookings from localStorage
    let bookings = JSON.parse(localStorage.getItem('sunwayBookings')) || [];

    // Add new booking
    bookings.push(bookingData);

    // Save back to localStorage
    localStorage.setItem('sunwayBookings', JSON.stringify(bookings));

    console.log('Booking saved:', bookingData);
}
