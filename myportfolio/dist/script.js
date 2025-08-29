// Smooth Scroll for Navbar Links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault(); // normal jump avoid
    const targetId = this.getAttribute('href');
    document.querySelector(targetId).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Contact Button Alert
const sendBtn = document.querySelector('.send-btn');
sendBtn.addEventListener('click', function () {
  alert("✅ Thank you for contacting me, Sathveeka! I will reach you soon.");
});