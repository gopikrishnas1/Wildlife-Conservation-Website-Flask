document.addEventListener("DOMContentLoaded", () => {
  // Phase 1: nav and account dropdown behavior.
  const userDropdown = document.getElementById("userDropdown");
  const userDropdownBtn = document.getElementById("userDropdownBtn");
  const dropdownMenu = document.getElementById("dropdownMenu");

  if (userDropdown && userDropdownBtn && dropdownMenu) {
    userDropdownBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const isExpanded = userDropdown.classList.toggle("active");
      userDropdownBtn.setAttribute("aria-expanded", String(isExpanded));
    });

    window.addEventListener("click", (event) => {
      if (!userDropdown.contains(event.target)) {
        userDropdown.classList.remove("active");
        userDropdownBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("siteNav");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("active");
      const isExpanded = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isExpanded));
    });
  }

  // Phase 2: auto-dismiss flash banners.
  const flashMessages = document.querySelectorAll(".flash");
  flashMessages.forEach((message) => {
    setTimeout(() => {
      message.style.opacity = "0";
      message.style.transform = "translateY(-4px)";
      setTimeout(() => {
        message.style.display = "none";
      }, 300);
    }, 4500);
  });

  // Phase 3: about page accordion.
  const accordionButtons = document.querySelectorAll(".toggle-btn");
  accordionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const box = button.closest(".info-box");
      if (!box) {
        return;
      }

      const content = box.querySelector(".info-content");
      const icon = button.querySelector("i");
      if (!content) {
        return;
      }

      const isOpen = content.classList.contains("active");
      document.querySelectorAll(".info-content").forEach((item) => item.classList.remove("active"));
      document.querySelectorAll(".toggle-btn i").forEach((item) => item.classList.remove("fa-rotate-180"));

      if (!isOpen) {
        content.classList.add("active");
        if (icon) {
          icon.classList.add("fa-rotate-180");
        }
      }
    });
  });

  // Phase 4: report page image preview.
  const mediaInput = document.getElementById("media");
  const imagePreview = document.getElementById("imagePreview");

  if (mediaInput && imagePreview) {
    mediaInput.addEventListener("change", (event) => {
      const file = event.target.files[0];
      if (!file || !file.type.startsWith("image/")) {
        imagePreview.innerHTML = "";
        return;
      }

      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        imagePreview.innerHTML = `<img src="${loadEvent.target.result}" alt="Preview" class="preview-image">`;
      };
      reader.readAsDataURL(file);
    });
  }

  // Phase 5: homepage quote slider.
  let slideIndex = 0;
  const slides = document.querySelectorAll(".quote-slide");
  const prevButton = document.querySelector(".carousel-btn.left");
  const nextButton = document.querySelector(".carousel-btn.right");

  const showSlide = (index) => {
    if (!slides.length) {
      return;
    }

    if (index >= slides.length) {
      slideIndex = 0;
    } else if (index < 0) {
      slideIndex = slides.length - 1;
    } else {
      slideIndex = index;
    }

    slides.forEach((slide, position) => {
      slide.classList.toggle("active", position === slideIndex);
    });
  };

  if (slides.length) {
    showSlide(0);

    if (prevButton) {
      prevButton.addEventListener("click", () => showSlide(slideIndex - 1));
    }

    if (nextButton) {
      nextButton.addEventListener("click", () => showSlide(slideIndex + 1));
    }

    setInterval(() => showSlide(slideIndex + 1), 7000);
  }

  // Phase 6: reveal elements when they enter view.
  const animatedElements = document.querySelectorAll("[data-animate]");
  if (animatedElements.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    animatedElements.forEach((element) => observer.observe(element));
  }
});
