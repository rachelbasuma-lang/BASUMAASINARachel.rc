// Script de base pour interactions simples

document.addEventListener("DOMContentLoaded", function () {
    // Mise en surbrillance du lien actif dans le menu (utile si classe 'active' non ajoutée manuellement)
    const links = document.querySelectorAll("nav a");
    const currentPage = window.location.pathname.split("/").pop();
    links.forEach(link => {
      if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
      }
    });
  
    // Confirmation simple lors de l'envoi du formulaire
    const form = document.querySelector("form");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Merci pour votre message ! Nous vous répondrons rapidement.");
        form.reset();
      });
    }
  });