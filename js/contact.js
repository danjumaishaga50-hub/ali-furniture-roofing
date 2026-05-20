/* 
   Contact Page JavaScript
   Handles: Form submission and validation
*/

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form data
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value.trim();

            // Validate form
            if (!name || !email || !phone || !service || !message) {
                showMessage('Please fill in all fields.', 'error');
                return;
            }

            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showMessage('Please enter a valid email address.', 'error');
                return;
            }

            // Validate phone
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (!phoneRegex.test(phone)) {
                showMessage('Please enter a valid phone number.', 'error');
                return;
            }

            // If validation passes, show success message
            showMessage('Thank you for your message! We will get back to you soon.', 'success');

            // Reset form
            contactForm.reset();

            // Optional: Send data to server (commented out for static site)
            // sendFormData(name, email, phone, service, message);
        });
    }

    // Function to display messages
    function showMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;

        // Auto-hide message after 5 seconds
        setTimeout(() => {
            formMessage.className = 'form-message';
            formMessage.textContent = '';
        }, 5000);
    }

    // Optional: Function to send form data to server
    // function sendFormData(name, email, phone, service, message) {
    //     const data = {
    //         name: name,
    //         email: email,
    //         phone: phone,
    //         service: service,
    //         message: message,
    //         timestamp: new Date().toISOString()
    //     };
    //
    //     // Send to server endpoint
    //     fetch('/api/contact', {
    //         method: 'POST',
    //         headers: {
    //             'Content-Type': 'application/json'
    //         },
    //         body: JSON.stringify(data)
    //     })
    //     .then(response => response.json())
    //     .then(result => {
    //         console.log('Form submitted successfully:', result);
    //     })
    //     .catch(error => {
    //         console.error('Error submitting form:', error);
    //     });
    // }
});
