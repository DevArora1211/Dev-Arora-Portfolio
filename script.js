
const typedText = document.querySelector('.typed-text');
const words = ['Aspiring Developer', 'Frontend Engineer', 'Python Developer', 'Web Developer'];
let wordIndex = 0;
let charIndex = 0;

function type() {
  if (!typedText) {
   return;
}

  if (charIndex < words[wordIndex].length) {
    typedText.textContent += words[wordIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, 100);
  } else {
    setTimeout(erase, 1500);
  }
}

function erase() {
  if (!typedText) {
     return;
  }

  if (charIndex > 0) {
    typedText.textContent = words[wordIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, 50);
  } else {
    wordIndex = (wordIndex + 1) % words.length;
    setTimeout(type, 500);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  type();

  const toggleBtn = document.getElementById("toggle-btn");
  toggleBtn?.addEventListener("click", toggleReadMore);
});

function toggleReadMore() {
  const extraText = document.getElementById("extra-text");
  const btn = document.getElementById("toggle-btn");

  if (!extraText || !btn) {
    return;
  }

  const isHidden = extraText.classList.contains("hidden");

  extraText.classList.toggle("hidden");
  btn.textContent = isHidden ? "Read Less" : "Read More";
  btn.setAttribute('aria-expanded', String(!isHidden));
}

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const status = document.getElementById("formStatus");

  if (!name || !email || !message) {
    status.textContent = "Please fill in all required fields.";
    status.style.color = "red";
    return;
  }

  status.textContent = "Message sent successfully!";
  status.style.color = "lightgreen";


  this.reset();
});
document.getElementById("disableContactBtn").addEventListener("click", function(event) {
  event.preventDefault();
});
function openFullscreen(element) {
  if (element.requestFullscreen) {
    element.requestFullscreen();
  } else if (element.webkitRequestFullscreen) { // Safari
    element.webkitRequestFullscreen();
  } else if (element.msRequestFullscreen) { // IE11
    element.msRequestFullscreen();
  }
}

