// My Bookings JavaScript - Handle viewing and canceling bookings

let currentCancelBookingId = null;

document.addEventListener('DOMContentLoaded', function () {
    loadBookings();
    setupModalHandlers();
});

function loadBookings() {
    // Get all bookings from localStorage
    const bookings = JSON.parse(localStorage.getItem('sunwayBookings')) || [];

    const bookingsGrid = document.getElementById('bookingsGrid');
    const emptyState = document.getElementById('emptyState');

    if (bookings.length === 0) {
        bookingsGrid.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }

    bookingsGrid.style.display = 'grid';
    emptyState.style.display = 'none';

    // Sort bookings by date (newest first)
    bookings.sort((a, b) => new Date(b.bookingDate) - new Date(a.bookingDate));

    // Clear existing content
    bookingsGrid.innerHTML = '';

    // Create booking cards
    bookings.forEach(booking => {
        const card = createBookingCard(booking);
        bookingsGrid.appendChild(card);
    });
}

function createBookingCard(booking) {
    const card = document.createElement('div');
    card.className = 'booking-card';

    const statusClass = `status-${booking.status}`;
    const statusText = booking.status.charAt(0).toUpperCase() + booking.status.slice(1);

    const bookingDate = new Date(booking.bookingDate).toLocaleDateString('en-MY', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    const travelDate = new Date(booking.travelDate).toLocaleDateString('en-MY', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    card.innerHTML = `
        <div class="booking-card-header">
            <div class="booking-id">${booking.bookingId}</div>
            <div class="booking-status ${statusClass}">${statusText}</div>
        </div>
        
        <h3 class="booking-package">${booking.packageName}</h3>
        <div class="booking-location">📍 ${booking.packageLocation}</div>
        
        <div class="booking-details">
            <div class="booking-detail-row">
                <span class="booking-detail-label">Duration:</span>
                <span class="booking-detail-value">${booking.packageDuration}</span>
            </div>
            <div class="booking-detail-row">
                <span class="booking-detail-label">Travel Date:</span>
                <span class="booking-detail-value">${travelDate}</span>
            </div>
            <div class="booking-detail-row">
                <span class="booking-detail-label">Travelers:</span>
                <span class="booking-detail-value">${booking.travelers} ${booking.travelers > 1 ? 'people' : 'person'}</span>
            </div>
            <div class="booking-detail-row">
                <span class="booking-detail-label">Total Amount:</span>
                <span class="booking-detail-value" style="color: var(--primary-color); font-size: 1.25rem;">RM ${booking.totalAmount.toLocaleString()}</span>
            </div>
            <div class="booking-detail-row">
                <span class="booking-detail-label">Booked On:</span>
                <span class="booking-detail-value">${bookingDate}</span>
            </div>
        </div>
        
        <div class="booking-actions">
            <button class="btn-cancel" 
                    onclick="showCancelModal('${booking.bookingId}')"
                    ${booking.status === 'cancelled' ? 'disabled' : ''}>
                ${booking.status === 'cancelled' ? 'Cancelled' : 'Cancel Booking'}
            </button>
        </div>
    `;

    return card;
}

function setupModalHandlers() {
    const modal = document.getElementById('cancelModal');
    const closeBtn = document.getElementById('cancelModalClose');
    const confirmBtn = document.getElementById('confirmCancel');

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('show');
        currentCancelBookingId = null;
    });

    confirmBtn.addEventListener('click', () => {
        if (currentCancelBookingId) {
            cancelBooking(currentCancelBookingId);
            modal.classList.remove('show');
            currentCancelBookingId = null;
        }
    });

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
            currentCancelBookingId = null;
        }
    });
}

function showCancelModal(bookingId) {
    currentCancelBookingId = bookingId;
    document.getElementById('cancelBookingId').textContent = bookingId;
    document.getElementById('cancelModal').classList.add('show');
}

function cancelBooking(bookingId) {
    // Get bookings from localStorage
    let bookings = JSON.parse(localStorage.getItem('sunwayBookings')) || [];

    // Find and update the booking status
    const bookingIndex = bookings.findIndex(b => b.bookingId === bookingId);

    if (bookingIndex !== -1) {
        bookings[bookingIndex].status = 'cancelled';

        // Save back to localStorage
        localStorage.setItem('sunwayBookings', JSON.stringify(bookings));

        // Reload bookings display
        loadBookings();

        // Show success message
        alert('Booking cancelled successfully!');
    }
}
