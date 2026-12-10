// Find the hamburger button
const menuToggle = document.querySelector("#menuToggle");
// Find the navigation menu
const navbar = document.querySelector("#navbar");
// Find the icon inside the button
const menuIcon = document.querySelector("#menuToggle i");
// Open and close the menu
menuToggle.addEventListener("click", function() {
    navbar.classList.toggle("active");
    if (navbar.classList.contains("active")) {
        menuIcon.classList.replace("fa-bars", "fa-xmark");
    } else {
        menuIcon.classList.replace("fa-xmark", "fa-bars");
    }
});

// Find all navigation links
const navigationLinks = document.querySelectorAll(".navbar a");
// Close menu when a link is clicked
navigationLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navbar.classList.remove("active");
        menuIcon.classList.replace("fa-xmark", "fa-bars");
    });
});


// PORTFOLIO CATEGORY FILTER
// 1. Select all filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");
// 2. Select all portfolio images
const portfolioItems = document.querySelectorAll(".portfolio-item");
// 3. Add a click event to every filter button
filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        // Remove active class from all buttons
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Add active class to the clicked button
        button.classList.add("active");
        // Get the selected category
        const selectedCategory = button.getAttribute("data-filter");
        // Check every portfolio image
        portfolioItems.forEach(function(item) {
            // Get the image category
            const imageCategory = item.getAttribute("data-category");
            // Display matching images
            if (selectedCategory === "all" || selectedCategory === imageCategory) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });
});


// PORTFOLIO LIGHTBOX
// 1. Select the Lightbox elements
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeButton = document.getElementById("lightboxClose");
const prevButton = document.getElementById("lightboxPrev");
const nextButton = document.getElementById("lightboxNext");
// 2. Create variables to track images and their positions
let currentImages = [];
let currentIndex = 0;
// 3. Open the Lightbox when an image is clicked
portfolioItems.forEach(function(item) {
    item.addEventListener("click", function() {
        // Get only the images currently displayed
        currentImages = Array.from(portfolioItems).filter(function(image) {
            return image.style.display !== "none";
        });
        // Find the position of the clicked image
        currentIndex = currentImages.indexOf(item);
        // Display the selected image
        showImage();
        // Open the Lightbox
        lightbox.classList.add("active");
    });
});
// 4. Function to display the selected image
function showImage() {
    const selectedImage = currentImages[currentIndex];
    lightboxImage.src = selectedImage.querySelector("img").src;
}
// 5. Function to close the Lightbox
function closeLightbox() {
    lightbox.classList.remove("active");
}
// 6. Close Lightbox when the close button is clicked
closeButton.addEventListener("click", closeLightbox);
// 7. Move to the previous image
prevButton.addEventListener("click", function() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = currentImages.length - 1;
    }

    showImage();
});
// 8. Move to the next image
nextButton.addEventListener("click", function() {
    currentIndex++;
    if (currentIndex >= currentImages.length) {
        currentIndex = 0;
    }
    showImage();
});
// 9. Close Lightbox when the dark background is clicked
lightbox.addEventListener("click", function(event) {
    if (event.target === lightbox) {
        closeLightbox();
    }
});
// 10. Keyboard controls
document.addEventListener("keydown", function(event) {
    if (!lightbox.classList.contains("active")) {
        return;
    }
    if (event.key === "Escape") {
        closeLightbox();
    }
    if (event.key === "ArrowRight") {
        nextButton.click();
    }
    if (event.key === "ArrowLeft") {
        prevButton.click();
    }
});


// 4. BOOKING FORM VALIDATION

function validateBookingForm() {
    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const eventDate = document.getElementById("eventDate").value;
    const message = document.getElementById("message").value.trim();
    // Check if any required field is empty
    if (!name || !email || !phone || !service || !eventDate || !message) {
        alert("Please fill in all the required fields.");
        return false;
    }
    // Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return false;
    }
    // Check phone number length
    if (phone.length < 7) {
        alert("Please enter a valid phone number.");
        return false;
    }
    // Check event date
    const selectedDate = new Date(eventDate + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
        alert("Please select today or a future event date.");
        return false;
    }
    alert("Your booking details are valid!");
    return true;
}

// 5. WHATSAPP BOOKING INTEGRATION
const bookingForm = document.getElementById("bookingForm");
bookingForm.addEventListener("submit", function(event) {
    // Prevent the page from refreshing
    event.preventDefault();
    // Validate the booking form
    if (!validateBookingForm()) {
        return;
    }
    // Collect booking information
    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const eventDate = document.getElementById("eventDate").value;
    const message = document.getElementById("message").value.trim();
    // Replace with the studio's real WhatsApp number
    const whatsappNumber = "2349112081303";
    // Prepare the WhatsApp message
    const bookingMessage = `
Hello Superprince Photography Services!
I would like to make a booking enquiry.
Name: ${name}
Email: ${email}
Phone: ${phone}
Service: ${service}
Event Date: ${eventDate}
Message: ${message}
    `;
    // Create the WhatsApp link
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(bookingMessage)}`;
    // Open WhatsApp
    window.open(whatsappURL, "_blank");
});

// 6. PRICING PACKAGE INTERACTION
const packageButtons = document.querySelectorAll(".package-btn");
packageButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        // Get the selected package
        const selectedPackage = button.getAttribute("data-package");
        // Get the booking message field
        const messageField = document.getElementById("message");
        // Fill in the selected package
        messageField.value = "I am interested in the " + selectedPackage + ".";
        // Move to the contact section
        document.getElementById("contact").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// 7. TESTIMONIAL SLIDER
const testimonialCards = document.querySelectorAll(".testimonial-card");
const testimonialPrev = document.getElementById("testimonialPrev");
const testimonialNext = document.getElementById("testimonialNext");
let testimonialIndex = 0;
// Display the selected testimonial
function showTestimonial() {
    testimonialCards.forEach(function(card, index) {
        card.style.display = index === testimonialIndex ? "block" : "none";
    });
}
// Show the previous testimonial
testimonialPrev.addEventListener("click", function() {
    testimonialIndex--;
    if (testimonialIndex < 0) {
        testimonialIndex = testimonialCards.length - 1;
    }
    showTestimonial();
});
// Show the next testimonial
testimonialNext.addEventListener("click", function() {
    testimonialIndex++;
    if (testimonialIndex >= testimonialCards.length) {
        testimonialIndex = 0;
    }
    showTestimonial();
});
// Display the first testimonial
if (testimonialCards.length > 0) {
    showTestimonial();
}


// 8. ACTIVE NAVIGATION HIGHLIGHTING

const navigationLink = document.querySelectorAll(".navbar a");
const pageSections = document.querySelectorAll("section[id]");
// Observe sections as they enter the screen
const sectionObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            const currentSection = entry.target.id;
            // Remove active class from all navigation links
            navigationLinks.forEach(function(link) {
                link.classList.remove("active");
                // Highlight the matching navigation link
                if (link.getAttribute("href") === "#" + currentSection) {
                    link.classList.add("active");
                }
            });
        }
    });
}, {
    threshold: 0.3
});
// Observe every page section
pageSections.forEach(function(section) {
    sectionObserver.observe(section);
});
