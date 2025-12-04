document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const successMessageDiv = document.getElementById('success-message');

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        resetValidationState();

        let isValid = true;

        
        if (nameInput.value.trim() === '') {
            showError(nameInput, 'error-name', 'Nama tidak boleh kosong');
            isValid = false;
        }

        if (emailInput.value.trim() === '') {
            showError(emailInput, 'error-email', 'Email harus diisi');
            isValid = false;
        }

        if (messageInput.value.trim() === '') {
            showError(messageInput, 'error-message', 'Pesan tidak boleh kosong');
            isValid = false;
        }

        if (isValid) {
            successMessageDiv.innerText = "Pesan berhasil dikirim! Terima kasih telah menghubungi saya.";
            successMessageDiv.style.display = 'block';

            contactForm.reset();

            setTimeout(() => {
                successMessageDiv.style.display = 'none';
            }, 3000);
        }
    });

    function showError(inputElement, errorId, message) {
        const errorElement = document.getElementById(errorId);
        
        inputElement.classList.add('input-error');
        
        errorElement.innerText = message;
        errorElement.style.display = 'block';
    }

    function resetValidationState() {
        successMessageDiv.style.display = 'none';

        const inputs = document.querySelectorAll('.form-group input, .form-group textarea');
        inputs.forEach(input => {
            input.classList.remove('input-error');
        });

        const errorTexts = document.querySelectorAll('.error-text');
        errorTexts.forEach(text => {
            text.style.display = 'none';
            text.innerText = '';
        });
    }
});