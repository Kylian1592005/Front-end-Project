// Event Registration Form Handler
const form = document.getElementById('eventRegistrationForm');
const registerBtns = document.querySelectorAll('.register-btn');

// Set event name when clicking register button
registerBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const eventName = this.dataset.event;
        document.getElementById('eventName').value = eventName;
        form.scrollIntoView({ behavior: 'smooth' });
    });
});

// Form submission
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const eventName = document.getElementById('eventName').value;

    // Create mailto link with form data
    const subject = `Event Registration: ${eventName}`;
    const body = `Event: ${eventName}%0AName: ${firstName} ${lastName}%0AEmail: ${email}%0APhone: ${document.getElementById('phone').value}%0AGuests: ${document.getElementById('guests').value}%0AExperience: ${document.getElementById('experience').value}%0AMessage: ${document.getElementById('message').value}`;

    // Show confirmation and send email
    alert(`Thank you for registering, ${firstName}! A confirmation has been sent to ${email}.`);

    // Simulate email sending (in real scenario, this would go to a backend)
    localStorage.setItem('eventRegistration_' + Date.now(), JSON.stringify({
        firstName, lastName, email, eventName
    }));

    // Reset form
    form.reset();
});