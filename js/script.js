
function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("show");
}


// ========== MOBILE MENU TOGGLE ==========
function toggleMenu() {
  const navLinks = document.querySelector(".nav-links");
  navLinks.classList.toggle("active");
}



// ========== CONTACT FORM VALIDATION ==========
function sendMessage() {
  const name = document.querySelector("input[placeholder='Your name']").value;
  const email = document.querySelector("input[placeholder='Your email']").value;
  const mobile = document.querySelector("input[placeholder='Mobile no.']").value;
  const address = document.querySelector("input[placeholder='Address']").value;
  const message = document.querySelector("textarea").value;

  if (name === "" || email === "" || mobile === "" || address === "" || message === "") {
    alert("❗ Please fill all fields");
    return;
  }

  alert("✅ Message Sent Successfully!\nThank you " + name + " 😊");
}



// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});
