// 1. Mobile Navigation Menu Toggle
const menuToggleBtn = document.getElementById("menuToggleBtn");
const navLinks = document.getElementById("navLinks");

if (menuToggleBtn && navLinks) {
    menuToggleBtn.addEventListener("click", function () {
        navLinks.classList.toggle("show-menu");
    });
}

// 2. Light and Dark Mode Switch
const themeToggleBtn = document.getElementById("themeToggleBtn");

if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeToggleBtn.textContent = "Light Mode";
        } else {
            themeToggleBtn.textContent = "Dark Mode";
        }
    });
}

// 3. Photo Gallery Slider on Home Page
const sliderImage = document.getElementById("sliderImage");
const sliderCaption = document.getElementById("sliderCaption");
const prevSlideBtn = document.getElementById("prevSlideBtn");
const nextSlideBtn = document.getElementById("nextSlideBtn");

<script>
  const slides = [
    {
      src: ":images:gallery-1.jpeg",
      alt: "Cozy seating area and warm lighting inside Cocoa Cafe",
      caption: "Cozy seating in Virar West"
    },
    {
      src: ":images:gallery-2.jpeg",
      alt: "Fresh coffee and dessert table setup at Cocoa Cafe",
      caption: "Fresh coffee and dessert table"
    },
    {
      src: ":images:gallery-3.jpeg",
      alt: "Evening snack and drink spread at Cocoa Cafe",
      caption: "Evening snack and drink spread"
    }
  ];

  const sliderImg = document.getElementById("sliderImage");
  const sliderCaption = document.getElementById("sliderCaption");
  const nextBtn = document.getElementById("nextSlideBtn");
  let currentIndex = 0;

  if (sliderImg && nextBtn) {
    nextBtn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % slides.length;
      sliderImg.src = slides[currentIndex].src;
      sliderImg.alt = slides[currentIndex].alt;
      if (sliderCaption) {
        sliderCaption.textContent = slides[currentIndex].caption;
      }
    });
  }
</script>

let currentSlideIndex = 0;

function updateSlide() {
    if (sliderImage && sliderCaption) {
        const currentSlide = slides[currentSlideIndex];
        sliderImage.setAttribute("src", currentSlide.src);
        sliderImage.setAttribute("alt", currentSlide.alt);
        sliderCaption.textContent = currentSlide.caption;
    }
}

if (prevSlideBtn && nextSlideBtn && sliderImage) {
    prevSlideBtn.addEventListener("click", function () {
        currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
        updateSlide();
    });

    nextSlideBtn.addEventListener("click", function () {
        currentSlideIndex = (currentSlideIndex + 1) % slides.length;
        updateSlide();
    });
}

// 4. Booking and Inquiry Form Validation
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

if (bookingForm && formMessage) {
    bookingForm.addEventListener("submit", function (event) {
        const nameInput = document.getElementById("customerName");
        const emailInput = document.getElementById("customerEmail");
        const phoneInput = document.getElementById("customerPhone");
        const guestsInput = document.getElementById("guestCount");
        const notesInput = document.getElementById("visitNotes");
        const confirmCheck = document.getElementById("confirmCheck");

        const cleanName = nameInput.value.trim();
        const cleanEmail = emailInput.value.trim();
        const cleanPhone = phoneInput.value.trim();
        const guestsNumber = parseInt(guestsInput.value, 10);
        const cleanNotes = notesInput.value.trim();

        if (cleanName.length < 2) {
            event.preventDefault();
            formMessage.textContent = "Please enter your full name (at least 2 characters).";
            return;
        }

        if (cleanEmail.indexOf("@") === -1 || cleanEmail.indexOf(".") === -1) {
            event.preventDefault();
            formMessage.textContent = "Please enter a valid email address.";
            return;
        }

        if (cleanPhone.length < 10) {
            event.preventDefault();
            formMessage.textContent = "Please enter a valid phone or WhatsApp number.";
            return;
        }

        if (isNaN(guestsNumber) || guestsNumber < 1 || guestsNumber > 30) {
            event.preventDefault();
            formMessage.textContent = "Please enter a guest count between 1 and 30.";
            return;
        }

        if (cleanNotes.length < 3) {
            event.preventDefault();
            formMessage.textContent = "Please add your preferred time or order details.";
            return;
        }

        if (!confirmCheck.checked) {
            event.preventDefault();
            formMessage.textContent = "Please check the confirmation box before submitting.";
            return;
        }

        formMessage.textContent = "Checking and sending your request for Cocoa Cafe...";
    });
}
