// loder
document.addEventListener("DOMContentLoaded", () => {
  const loader = document.querySelector(".loader");

  setTimeout(() => {
    loader.style.opacity = "0";
    setTimeout(() => (loader.style.display = "none"), 500);
  }, 1000);
});

document.addEventListener("DOMContentLoaded", function () {
  const searchBox = document.querySelector(".search-container");
  if (!searchBox) return;

  const searchInput = searchBox.querySelector("input");
  const searchBtn = searchBox.querySelector(".search-btn"); // 🔥 IMPORTANT CHANGE
  const closeIcon = searchBox.querySelector(".close-icon");

  // ================= MESSAGE =================
  let message = document.createElement("div");
  message.classList.add("search-message");
  searchBox.appendChild(message);

  // ================= SEARCH FUNCTION =================
  function performSearch() {
    let value = searchInput.value.toLowerCase().trim();

    message.innerText = "";

    if (value === "") {
      message.innerText = "Please enter something 😅";
      return;
    }

    if (value.includes("blog")) {
      window.location.href = "blogs.html";
    } else if (value.includes("home")) {
      window.location.href = "index.html";
    } else if (value.includes("design")) {
      window.location.href = "design.html";
    } else {
      message.innerText = "No results found 😢";
    }
  }

  // ================= BUTTON CLICK (MAIN FIX) =================
  if (searchBtn) {
    searchBtn.addEventListener("click", function (e) {
      e.stopPropagation();

      // open first
      if (!searchBox.classList.contains("active")) {
        searchBox.classList.add("active");
        searchInput.focus();
        return;
      }

      // if close icon clicked
      if (e.target.classList.contains("close-icon")) {
        searchInput.value = "";
        message.innerText = "";
        searchBox.classList.remove("active");
        searchInput.blur();
        return;
      }

      // otherwise search
      performSearch();
    });
  }

  // ================= INPUT =================
  searchInput.addEventListener("click", function (e) {
    e.stopPropagation();
  });

  searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      performSearch();
    }
  });

  // ================= CLICK OUTSIDE =================
  document.addEventListener("click", function () {
    searchBox.classList.remove("active");
  });
});

// ================= HEADER BACKGROUND ON SCROLL =================
window.addEventListener("scroll", function () {
  const header = document.querySelector(".nav-header");
  header.classList.toggle("scrolled", window.scrollY > 50);
});

/* ================= 
  HEADER SCROLL 
================= */

var didScroll;
var lastScrollTop = 0;
var delta = 5;
var navbarHeight = document.querySelector("header").offsetHeight;

window.addEventListener("scroll", function () {
  didScroll = true;
});

setInterval(function () {
  if (didScroll) {
    hasScrolled();
    didScroll = false;
  }
}, 250);

function hasScrolled() {
  var st = window.pageYOffset || document.documentElement.scrollTop;

  if (Math.abs(lastScrollTop - st) <= delta) return;

  if (st > lastScrollTop && st > navbarHeight) {
    document.querySelector("header").classList.remove("nav-down");
    document.querySelector("header").classList.add("nav-up");
  } else {
    document.querySelector("header").classList.remove("nav-up");
    document.querySelector("header").classList.add("nav-down");
  }

  lastScrollTop = st;
}

/* ================= MOUSE GLOW ================= */
const card = document.querySelector(".profile-card");

if (card) {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--x", e.clientX - rect.left + "px");
    card.style.setProperty("--y", e.clientY - rect.top + "px");
  });
}

/* ================= TYPING EFFECT ================= */
const text = "I'm Mitesh";
let i = 0;

function typing() {
  const el = document.querySelector(".typing");
  if (!el) return;

  if (i < text.length) {
    el.innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 70);
  }
}

document.addEventListener("DOMContentLoaded", typing);

/* ================= SCROLL REVEAL ================= */
const elements = document.querySelectorAll(
  ".profile-card, .hero-content, .stats-card",
);

function revealElements() {
  elements.forEach((el) => {
    const top = el.getBoundingClientRect().top;

    if (top < window.innerHeight - 80) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    } else {
      el.style.opacity = "0";
      el.style.transform = "translateY(40px)";
    }
  });
}

/* initial state */
elements.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(40px)";
  el.style.transition = "0.6s ease";
});

window.addEventListener("load", revealElements);
window.addEventListener("scroll", revealElements);

/* ================= GSAP COUNTER ================= */

gsap.registerPlugin(ScrollTrigger);

/* ================= STATS ENTRY ANIMATION ================= */

gsap.from(".stat", {
  y: 80,
  opacity: 0,
  duration: 1,
  stagger: 0.25,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".stats-card",
    start: "top 80%",
  },
});

/* ================= COUNTER ANIMATION ================= */

const counters = document.querySelectorAll(".counter");

counters.forEach((counter) => {
  let target = +counter.getAttribute("data-target");

  let obj = { val: 0 };

  gsap.to(obj, {
    val: target,
    duration: 2,
    ease: "power4.out",

    scrollTrigger: {
      trigger: counter,
      start: "top 85%",
    },

    onUpdate: () => {
      counter.innerText = Math.floor(obj.val);
    },

    onComplete: () => {
      // 🔥 bounce effect
      gsap.fromTo(
        counter,
        { scale: 1 },
        {
          scale: 1.25,
          duration: 0.2,
          yoyo: true,
          repeat: 1,
          ease: "power2.out",
        },
      );

      // 🔥 glow pulse
      gsap.fromTo(
        counter,
        { textShadow: "0 0 0px #00ffe1" },
        {
          textShadow: "0 0 20px #00ffe1",
          duration: 0.5,
          yoyo: true,
          repeat: 1,
        },
      );
    },
  });
});

/* ================= ABOUT ANIMATION ================= */

const aboutItems = document.querySelectorAll(
  ".about-title, .about-card, .about-img",
);

aboutItems.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(40px)";
  el.style.transition = "0.6s ease";
});

window.addEventListener("scroll", () => {
  aboutItems.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
});

// Skills section animation

const bars = document.querySelectorAll(".bar span");

function animateBars() {
  bars.forEach((bar) => {
    const width = bar.style.width;
    bar.style.width = "0";

    setTimeout(() => {
      bar.style.width = width;
    }, 200);
  });
}

window.addEventListener("load", animateBars);

// Works section - Swiper slider

document.addEventListener("DOMContentLoaded", function () {
  var swiper = new Swiper(".works-slider", {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    centeredSlides: true,

    // autoplay: {
    //   delay: 3000,
    //   disableOnInteraction: false,
    //   pauseOnMouseEnter: true,
    // },

    speed: 800,

    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
});

// ================= CONTACT FORM VALIDATION =================

const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const message = document.getElementById("message");
    const country = document.getElementById("countryCode");

    const phoneLength = country.options[country.selectedIndex].dataset.length;

    // Reset errors
    document.querySelectorAll(".error").forEach((el) => {
      el.innerText = "";
    });

    // Name validation
    if (name.value.trim() === "") {
      document.getElementById("nameError").innerText = "Name required";
      isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
    if (!email.value.trim().match(emailPattern)) {
      document.getElementById("emailError").innerText = "Invalid email";
      isValid = false;
    }

    // Phone validation
    const phoneValue = phone.value.trim();

    if (!/^\d+$/.test(phoneValue) || phoneValue.length != phoneLength) {
      document.getElementById("phoneError").innerText =
        `Enter ${phoneLength} digit number`;
      isValid = false;
    }

    // India validation
    if (country.value === "+91") {
      if (!/^[6-9]\d{9}$/.test(phoneValue)) {
        document.getElementById("phoneError").innerText =
          "Invalid Indian number";
        isValid = false;
      }
    }

    // Message validation
    if (message.value.trim().length < 5) {
      document.getElementById("messageError").innerText =
        "Minimum 5 characters";
      isValid = false;
    }

    // Submit
    if (isValid) {
      form.submit();
    }
  });
}

// ================= SUCCESS + WHATSAPP =================

window.addEventListener("load", function () {
  const params = new URLSearchParams(window.location.search);

  if (params.get("success") === "1") {
    // 🔥 Success Popup
    const successBox = document.createElement("div");
    successBox.innerText = "✅ Message Sent Successfully";

    successBox.style = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #22c55e;
      color: #fff;
      padding: 12px 18px;
      border-radius: 8px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.3);
      z-index: 9999;
      font-weight: 500;
    `;

    document.body.appendChild(successBox);

    setTimeout(() => {
      successBox.remove();
    }, 3000);

    // 🔥 Dynamic WhatsApp message
    const name = params.get("name") || "";
    const phone = params.get("phone") || "";
    const msg = params.get("msg") || "";

    const waMessage = encodeURIComponent(
      `New Contact:\nName: ${name}\nPhone: ${phone}\nMessage: ${msg}`,
    );

    const waLink = `https://wa.me/918554075060?text=${waMessage}`;

    // 🔥 WhatsApp Button
    const btn = document.createElement("a");
    btn.href = waLink;
    btn.target = "_blank";
    btn.innerText = "💬 Send on WhatsApp";

    btn.style = `
      display: block;
      margin: 30px auto;
      padding: 14px 20px;
      background: #25D366;
      color: #fff;
      text-align: center;
      width: 240px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: bold;
      font-size: 16px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;

    // Hover effect
    btn.onmouseover = () => (btn.style.background = "#1ebe5d");
    btn.onmouseout = () => (btn.style.background = "#25D366");

    const formWrapper = document.querySelector(".contact-wrapper");
    formWrapper.appendChild(btn);

    // Clean URL
    window.history.replaceState({}, document.title, window.location.pathname);
  }
});

// ================= LIVE ERROR REMOVE =================

document.querySelectorAll("input, textarea").forEach((input) => {
  input.addEventListener("input", function () {
    const error = this.parentElement.querySelector(".error");
    if (error) error.innerText = "";
  });
});
