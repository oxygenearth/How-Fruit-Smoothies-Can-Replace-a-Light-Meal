// Popup functionality
const popup = document.getElementById('emailPopup');
const closePopupBtn = document.getElementById('closePopup');
const ctaImage1 = document.getElementById('ctaImage1');
const ctaImage2 = document.getElementById('ctaImage2');
const emailInput = document.getElementById('emailInput');
const emailError = document.getElementById('emailError');
const saveEmailBtn = document.getElementById('saveEmailBtn');
const directBtn = document.getElementById('directBtn');

const redirectUrl = 'https://22f71qj9ssi8qb2nu93rw6qzyr.hop.clickbank.net';

// Function to open popup
function openPopup() {
    popup.classList.add('active');
    document.body.style.overflow = 'hidden';
    emailError.textContent = '';
    emailInput.value = '';
}

// Function to close popup
function closePopup() {
    popup.classList.remove('active');
    document.body.style.overflow = 'auto';
    emailError.textContent = '';
}

// Function to validate email
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Function to save email and redirect
function saveEmailAndRedirect() {
    const email = emailInput.value.trim();
    
    if (!email) {
        emailError.textContent = 'Please enter your email address';
        emailInput.focus();
        return;
    }
    
    if (!validateEmail(email)) {
        emailError.textContent = 'Please enter a valid email address';
        emailInput.focus();
        return;
    }
    
    // Clear any previous error
    emailError.textContent = '';
    
    // Save email via PHP
    const formData = new FormData();
    formData.append('email', email);
    
    fetch('save_email.php', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        // Redirect regardless of save success (as per requirements)
        window.location.href = redirectUrl;
    })
    .catch(error => {
        console.error('Error saving email:', error);
        // Still redirect even if there's an error
        window.location.href = redirectUrl;
    });
}

// Function to direct redirect
function directRedirect() {
    window.location.href = redirectUrl;
}

// Event listeners for opening popup
ctaImage1.addEventListener('click', openPopup);
ctaImage2.addEventListener('click', openPopup);

// Event listener for closing popup
closePopupBtn.addEventListener('click', closePopup);

// Close popup when clicking outside
popup.addEventListener('click', function(e) {
    if (e.target === popup) {
        closePopup();
    }
});

// Close popup on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && popup.classList.contains('active')) {
        closePopup();
    }
});

// Event listener for save email button
saveEmailBtn.addEventListener('click', saveEmailAndRedirect);

// Event listener for direct button
directBtn.addEventListener('click', directRedirect);

// Allow Enter key to submit email
emailInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        saveEmailAndRedirect();
    }
});

// Clear error message when user starts typing
emailInput.addEventListener('input', function() {
    if (emailError.textContent) {
        emailError.textContent = '';
    }
});