document.addEventListener("DOMContentLoaded", function () {
  const menuButton = document.querySelector(".menu-button");
  const menuModal = document.getElementById("menu-modal");
  const menuClose = document.getElementById("menu-close");

  // Simpan HTML asli tombol hamburger
  const originalButtonHTML = menuButton.innerHTML;

  // SVG untuk tombol close (X)
  const closeButtonSVG = `
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 6L6 18" stroke="rgba(255, 255, 255, 0.5)" stroke-width="2" stroke-linecap="round"/>
    <path d="M6 6L18 18" stroke="rgba(255, 255, 255, 0.5)" stroke-width="2" stroke-linecap="round"/>
  </svg>
`;

  // Fungsi untuk toggle menu
  function toggleMenu() {
    const isMenuOpen = menuModal.classList.contains("active");

    if (isMenuOpen) {
      // Tutup menu dan kembalikan ke hamburger
      menuModal.classList.remove("active");
      menuButton.innerHTML = originalButtonHTML;
      document.body.style.overflow = "";
    } else {
      // Buka menu dan ganti dengan X
      menuModal.classList.add("active");
      menuButton.innerHTML = closeButtonSVG;
      document.body.style.overflow = "hidden";
    }
  }

  // Event listeners
  menuButton.addEventListener("click", toggleMenu);
  menuClose.addEventListener("click", toggleMenu);

  // Tutup menu saat klik di luar
  menuModal.addEventListener("click", function (e) {
    if (e.target === menuModal) {
      toggleMenu();
    }
  });

  // Tutup menu dengan Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menuModal.classList.contains("active")) {
      toggleMenu();
    }
  });
});
