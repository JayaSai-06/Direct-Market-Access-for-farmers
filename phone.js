document.getElementById('phone-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const phoneInput = document.getElementById('phone');
    const errorMessage = document.getElementById('error-message');

    const phonePattern = /^\(\d{3}\) \d{3}-\d{4}$/;
    if (!phonePattern.test(phoneInput.value)) {
        errorMessage.textContent = 'Invalid phone number format. Use (123) 456-7890';
        errorMessage.style.display = 'block';
    } else {
        errorMessage.style.display = 'none';
        alert('Phone number submitted successfully!');
        // You can proceed with form submission or further processing here
    }
});
