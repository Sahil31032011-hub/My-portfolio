document.addEventListener("DOMContentLoaded", () => {
  const video = document.getElementById("heroVideo");
  const menuButton = document.querySelector(".mobile-menu-toggle");
  const navigation = document.getElementById("primary-navigation");
  const year = document.getElementById("year");

  if (year) year.textContent = String(new Date().getFullYear());

  if (video) {
    video.loop = false;
    video.addEventListener("ended", () => {
      console.info("Hero background video reached its final frame.");
    });

    const startVideo = async () => {
      try {
        video.currentTime = 0;
        await video.play();
      } catch (error) {
        // Autoplay can be blocked by browser or device settings.
        // The hero remains readable because the page has a dark fallback background.
        console.warn("Hero background video could not autoplay:", error);
      }
    };

    if (video.readyState >= 1) {
      startVideo();
    } else {
      video.addEventListener("loadedmetadata", startVideo, { once: true });
    }
  }

  if (menuButton && navigation) {
    const closeMenu = () => {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
      menuButton.innerHTML = '<i class="ph ph-list" aria-hidden="true"></i>';
    };

    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeMenu();
      } else {
        navigation.classList.add("is-open");
        menuButton.setAttribute("aria-expanded", "true");
        menuButton.setAttribute("aria-label", "Close navigation menu");
        menuButton.innerHTML = '<i class="ph ph-x" aria-hidden="true"></i>';
      }
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1024) closeMenu();
    });
  }
});