// users/static/users/script.js

document.addEventListener('DOMContentLoaded', () => {
    // Find all password fields that need a toggle button
    const passwordFields = document.querySelectorAll('input[type="password"]');

    passwordFields.forEach(passwordInput => {
        // 1. Create the toggle button element (an eye icon is typical)
        const toggleButton = document.createElement('span');
        toggleButton.textContent = '👁️'; // Eye icon emoji
        toggleButton.className = 'password-toggle';

        // Wrap the input and the button in a div for easy styling
        const wrapper = document.createElement('div');
        wrapper.className = 'password-input-wrapper';

        // Insert the wrapper before the input
        passwordInput.parentNode.insertBefore(wrapper, passwordInput);

        // Move the input and button into the wrapper
        wrapper.appendChild(passwordInput);
        wrapper.appendChild(toggleButton);

        // 2. Add the click event listener
        toggleButton.addEventListener('click', () => {
            // Check the current type and switch it
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);

            // Change the icon/text based on the state
            toggleButton.textContent = type === 'password' ? '👁️' : '🔒';
        });
    });
});

// users/static/users/script.js (Add this function to the bottom)

// Function for password matching validation
const validatePasswordMatch = () => {
    const passwordInput = document.querySelector('#id_password1'); // Django's default ID for first password
    const confirmPasswordInput = document.querySelector('#id_password2'); // Django's default ID for confirmation

    // Only run this validation if both fields exist (i.e., on the registration page)
    if (passwordInput && confirmPasswordInput) {
        const form = passwordInput.closest('form');

        form.addEventListener('submit', (e) => {
            // Remove previous error messages
            let existingError = form.querySelector('.js-error-match');
            if (existingError) {
                existingError.remove();
            }

            if (passwordInput.value !== confirmPasswordInput.value) {
                e.preventDefault(); // Stop form submission!

                // Create and display the error message
                const errorMessage = document.createElement('p');
                errorMessage.textContent = 'Passwords do not match!';
                errorMessage.className = 'error-message js-error-match'; 

                // Append the error message below the confirm field
                confirmPasswordInput.parentNode.appendChild(errorMessage);

                // Optional: Add a class to highlight the field itself
                confirmPasswordInput.classList.add('input-error');
            } else {
                confirmPasswordInput.classList.remove('input-error');
            }
        });
    }
};

// Call the validation function after the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // ... (password toggle script is here) ...

    validatePasswordMatch(); // <-- Run the password validation function
});
