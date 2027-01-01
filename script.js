var themeBtn = document.getElementById("theme-btn");
var menuBtn = document.getElementById("menu-btn");
var navMenu = document.getElementById("nav-menu");
var contactForm = document.getElementById("contact-form");
var formStatus = document.getElementById("form-status");

// Toggle dark mode
themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "Light Mode";
  } else {
    themeBtn.textContent = "Dark Mode";
  }
});

// Toggle mobile menu
menuBtn.addEventListener("click", function () {
  navMenu.classList.toggle("open");
});

// Close mobile menu after clicking a link
var navLinks = navMenu.querySelectorAll("a");
for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    navMenu.classList.remove("open");
  });
}

// Contact form submit message
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  var nameInput = document.getElementById("name").value.trim();
  formStatus.textContent = "Thanks, " + nameInput + "! Your message has been noted.";
  contactForm.reset();
});
