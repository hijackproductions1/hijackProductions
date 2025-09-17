// Handle form submission
document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevents page refresh

    // Collect form values
    let params = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        message: document.getElementById("message").value.trim()
    };

    const serviceID = "service_iddsf68";   // your service ID
    const templateID = "template_6jd81jm"; // your template ID

    // Send email
    emailjs.send(serviceID, templateID, params)
    .then(response => {
        console.log("✅ Email sent successfully:", response);
        alert("Your message has been sent successfully!");
        document.getElementById("contact-form").reset();
    })
    .catch(error => {
        console.error("❌ Error sending email:", error);
        alert("Failed to send email. Please try again later.");
    });
});


    const sliderItems = document.querySelectorAll('.slider-item');
    const leftArrow = document.querySelector('.left-arrow');
    const rightArrow = document.querySelector('.right-arrow');
    let currentIndex = 0;
    let intervalId;

    // Function to show a specific slide
    function showSlide(index) {
        sliderItems.forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });
    }

    // Auto-rotation every 7 seconds
    function startSlider() {
        intervalId = setInterval(() => {
            currentIndex = (currentIndex + 1) % sliderItems.length;
            showSlide(currentIndex);
        }, 7000);
    }

    // Stop auto-rotation temporarily on manual interaction
    function resetSlider() {
        clearInterval(intervalId);
        startSlider();
    }

    // Arrow navigation
    leftArrow.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + sliderItems.length) % sliderItems.length;
        showSlide(currentIndex);
        resetSlider();
    });

    rightArrow.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % sliderItems.length;
        showSlide(currentIndex);
        resetSlider();
    });

    // Start the slider on page load
    showSlide(currentIndex); // Show the first slide immediately
    startSlider();

// Close modal then scroll to contact for CTA buttons
document.addEventListener('click', function(e) {
    const target = e.target.closest('a.btn, button.btn');
    if (!target) return;
    const href = target.getAttribute('href');
    if (href === '#contact') {
        const openModalEl = document.querySelector('.modal.show');
        if (openModalEl) {
            const modal = bootstrap.Modal.getInstance(openModalEl) || new bootstrap.Modal(openModalEl);
            modal.hide();
            setTimeout(() => {
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }, 250);
            e.preventDefault();
        }
    }
});
