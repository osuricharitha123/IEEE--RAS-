// Select all sections and navbar links
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

// Scroll event for active navbar link
window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// Button click function to show/hide photos
function togglePhotos() {
  const gallery = document.getElementById("photoGallery");

  if (gallery.style.display === "grid") {
    gallery.style.display = "none";
  } else {
    gallery.style.display = "grid";
  }
}
