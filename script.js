/* =========================================================
   DREAMSCAPE — DREAM EXPLORER
   Complete JavaScript
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =======================================================
     ELEMENTS
  ======================================================= */

  const body = document.body;

  const header = document.getElementById("header");

  const menuToggle = document.getElementById("menuToggle");
  const navbar = document.getElementById("navbar");

  const searchOpen = document.getElementById("searchOpen");
  const searchClose = document.getElementById("searchClose");
  const searchOverlay = document.getElementById("searchOverlay");
  const destinationSearch = document.getElementById("destinationSearch");

  const favoritesBtn = document.getElementById("favoritesBtn");
  const favoritesPanel = document.getElementById("favoritesPanel");
  const favoritesClose = document.getElementById("favoritesClose");
  const favoritesList = document.getElementById("favoritesList");
  const favoriteCount = document.querySelector(".favorite-count");

  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toastMessage");

  const backToTop = document.getElementById("backToTop");

  const currentYear = document.getElementById("currentYear");

  const reviewCards = document.querySelectorAll(".review-card");
  const reviewPrev = document.getElementById("reviewPrev");
  const reviewNext = document.getElementById("reviewNext");

  const plannerForm = document.getElementById("plannerForm");
  const newsletterForm = document.getElementById("newsletterForm");


  /* =======================================================
     YEAR
  ======================================================= */

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  /* =======================================================
     HEADER SCROLL EFFECT
  ======================================================= */

  function handleHeader() {

    if (!header) return;

    if (window.scrollY > 60) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

  }

  window.addEventListener("scroll", handleHeader);

  handleHeader();


  /* =======================================================
     MOBILE MENU
  ======================================================= */

  if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {

      const isOpen = navbar.classList.toggle("active");

      body.classList.toggle("menu-open", isOpen);

      const icon = menuToggle.querySelector("i");

      if (icon) {

        if (isOpen) {
          icon.classList.remove("fa-bars");
          icon.classList.add("fa-xmark");
        } else {
          icon.classList.remove("fa-xmark");
          icon.classList.add("fa-bars");
        }

      }

    });


    /* Close menu when clicking navigation */

    const navLinks = navbar.querySelectorAll("a");

    navLinks.forEach(link => {

      link.addEventListener("click", () => {

        navbar.classList.remove("active");
        body.classList.remove("menu-open");

        const icon = menuToggle.querySelector("i");

        if (icon) {
          icon.classList.remove("fa-xmark");
          icon.classList.add("fa-bars");
        }

      });

    });

  }


  /* =======================================================
     SEARCH OVERLAY
  ======================================================= */

  function openSearch() {

    if (!searchOverlay) return;

    searchOverlay.classList.add("active");
    body.classList.add("search-open");

    setTimeout(() => {

      if (destinationSearch) {
        destinationSearch.focus();
      }

    }, 300);

  }


  function closeSearch() {

    if (!searchOverlay) return;

    searchOverlay.classList.remove("active");
    body.classList.remove("search-open");

  }


  if (searchOpen) {
    searchOpen.addEventListener("click", openSearch);
  }


  if (searchClose) {
    searchClose.addEventListener("click", closeSearch);
  }


  /* Close search when clicking outside box */

  if (searchOverlay) {

    searchOverlay.addEventListener("click", event => {

      if (event.target === searchOverlay) {
        closeSearch();
      }

    });

  }


  /* Escape key */

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

      closeSearch();

      if (favoritesPanel) {
        favoritesPanel.classList.remove("active");
      }

      if (navbar) {
        navbar.classList.remove("active");
      }

      body.classList.remove(
        "menu-open",
        "search-open",
        "favorites-open"
      );

    }

  });


  /* =======================================================
     SEARCH SUGGESTIONS
  ======================================================= */

  const suggestionButtons = document.querySelectorAll(
    ".suggestion-tags button"
  );

  suggestionButtons.forEach(button => {

    button.addEventListener("click", () => {

      if (!destinationSearch) return;

      destinationSearch.value = button.textContent.trim();

      destinationSearch.focus();

    });

  });


  /* =======================================================
     FAVORITES SYSTEM
  ======================================================= */

  let favorites = [];


  function loadFavorites() {

    try {

      const saved = localStorage.getItem(
        "dreamscapeFavorites"
      );

      if (saved) {
        favorites = JSON.parse(saved);
      }

    } catch (error) {

      favorites = [];

    }

  }


  function saveFavorites() {

    localStorage.setItem(
      "dreamscapeFavorites",
      JSON.stringify(favorites)
    );

  }


  function updateFavoriteCount() {

    if (favoriteCount) {
      favoriteCount.textContent = favorites.length;
    }

  }


  function renderFavorites() {

    if (!favoritesList) return;


    if (favorites.length === 0) {

      favoritesList.innerHTML = `
        <div class="empty-favorites">

          <span>♡</span>

          <h4>Your dream list is empty</h4>

          <p>
            Tap the heart on a destination
            to save it here.
          </p>

        </div>
      `;

      return;

    }


    favoritesList.innerHTML = "";


    favorites.forEach((place, index) => {

      const item = document.createElement("div");

      item.style.cssText = `
        display:flex;
        align-items:center;
        justify-content:space-between;
        gap:15px;
        padding:15px 0;
        border-bottom:1px solid rgba(23,35,31,.12);
      `;


      item.innerHTML = `
        <div>

          <strong
            style="
              display:block;
              font-family:'Playfair Display',serif;
              font-size:20px;
            "
          >
            ${escapeHTML(place)}
          </strong>

          <span
            style="
              display:block;
              margin-top:4px;
              color:#6c756f;
              font-size:11px;
            "
          >
            Saved destination
          </span>

        </div>

        <button
          class="remove-favorite"
          data-index="${index}"
          style="
            width:35px;
            height:35px;
            border-radius:50%;
            background:#f7f5f0;
          "
          aria-label="Remove ${escapeHTML(place)}"
        >
          <i class="fa-solid fa-xmark"></i>
        </button>
      `;


      favoritesList.appendChild(item);

    });


    const removeButtons = favoritesList.querySelectorAll(
      ".remove-favorite"
    );


    removeButtons.forEach(button => {

      button.addEventListener("click", () => {

        const index = Number(
          button.dataset.index
        );

        const removed = favorites[index];

        favorites.splice(index, 1);

        saveFavorites();

        updateFavoriteCount();

        renderFavorites();

        updateFavoriteButtons();

        showToast(
          `${removed} removed from your dream list`
        );

      });

    });

  }


  function escapeHTML(value) {

    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  }


  function updateFavoriteButtons() {

    const buttons = document.querySelectorAll(
      ".favorite-btn"
    );


    buttons.forEach(button => {

      const place = button.dataset.place;

      const icon = button.querySelector("i");

      const isFavorite = favorites.includes(place);

      button.classList.toggle(
        "is-favorite",
        isFavorite
      );


      if (icon) {

        if (isFavorite) {

          icon.classList.remove("fa-regular");
          icon.classList.add("fa-solid");

        } else {

          icon.classList.remove("fa-solid");
          icon.classList.add("fa-regular");

        }

      }

    });

  }


  const favoriteButtons = document.querySelectorAll(
    ".favorite-btn"
  );


  favoriteButtons.forEach(button => {

    button.addEventListener("click", () => {

      const place = button.dataset.place;

      if (!place) return;


      if (favorites.includes(place)) {

        favorites = favorites.filter(
          item => item !== place
        );

        showToast(
          `${place} removed from your dream list`
        );

      } else {

        favorites.push(place);

        showToast(
          `${place} added to your dream list`
        );

      }


      saveFavorites();

      updateFavoriteCount();

      updateFavoriteButtons();

      renderFavorites();

    });

  });


  /* Load saved favorites */

  loadFavorites();

  updateFavoriteCount();

  updateFavoriteButtons();

  renderFavorites();


  /* =======================================================
     FAVORITES PANEL
  ======================================================= */

  if (favoritesBtn) {

    favoritesBtn.addEventListener("click", () => {

      favoritesPanel.classList.add("active");

      body.classList.add("favorites-open");

    });

  }


  if (favoritesClose) {

    favoritesClose.addEventListener("click", () => {

      favoritesPanel.classList.remove("active");

      body.classList.remove("favorites-open");

    });

  }


  /* =======================================================
     TOAST
  ======================================================= */

  let toastTimer;


  function showToast(message) {

    if (!toast) return;

    toastMessage.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

      toast.classList.remove("show");

    }, 2800);

  }


  /* =======================================================
     EXPERIENCE FILTER
  ======================================================= */

  const filterButtons = document.querySelectorAll(
    ".experience-filter"
  );

  const filterCards = document.querySelectorAll(
    ".filter-card"
  );


  filterButtons.forEach(button => {

    button.addEventListener("click", () => {

      const filter = button.dataset.filter;


      filterButtons.forEach(btn => {
        btn.classList.remove("active");
      });

      button.classList.add("active");


      filterCards.forEach(card => {

        const category = card.dataset.category;


        if (
          filter === "all" ||
          category === filter
        ) {

          card.style.display = "";

          requestAnimationFrame(() => {
            card.style.opacity = "1";
            card.style.transform = "scale(1)";
          });

        } else {

          card.style.opacity = "0";
          card.style.transform = "scale(.96)";

          setTimeout(() => {

            if (
              filter !== "all" &&
              card.dataset.category !== filter
            ) {
              card.style.display = "none";
            }

          }, 200);

        }

      });

    });

  });


  /* =======================================================
     REVIEW SLIDER
  ======================================================= */

  let currentReview = 0;


  function showReview(index) {

    if (!reviewCards.length) return;


    currentReview =
      (index + reviewCards.length) %
      reviewCards.length;


    reviewCards.forEach((card, i) => {

      card.classList.toggle(
        "active",
        i === currentReview
      );

    });

  }


  if (reviewNext) {

    reviewNext.addEventListener("click", () => {

      showReview(currentReview + 1);

    });

  }


  if (reviewPrev) {

    reviewPrev.addEventListener("click", () => {

      showReview(currentReview - 1);

    });

  }


  /* Auto slider */

  let reviewAutoPlay = setInterval(() => {

    showReview(currentReview + 1);

  }, 6000);


  const reviewSlider = document.getElementById(
    "reviewSlider"
  );


  if (reviewSlider) {

    reviewSlider.addEventListener(
      "mouseenter",
      () => {
        clearInterval(reviewAutoPlay);
      }
    );


    reviewSlider.addEventListener(
      "mouseleave",
      () => {

        reviewAutoPlay = setInterval(() => {

          showReview(currentReview + 1);

        }, 6000);

      }
    );

  }


  /* =======================================================
     TRIP PLANNER
  ======================================================= */

  if (plannerForm) {

    plannerForm.addEventListener("submit", event => {

      event.preventDefault();


      const destination =
        document.getElementById(
          "tripDestination"
        )?.value.trim();


      const days =
        document.getElementById(
          "tripDays"
        )?.value;


      const style =
        document.getElementById(
          "travelStyle"
        )?.value;


      if (!destination || !days || !style) {

        showToast(
          "Please complete your dream trip details"
        );

        return;

      }


      showToast(
        `Dream trip for ${destination} is ready to explore`
      );


      setTimeout(() => {

        document
          .getElementById("experiences")
          ?.scrollIntoView({
            behavior: "smooth"
          });

      }, 1000);

    });

  }


  /* =======================================================
     NEWSLETTER
  ======================================================= */

  if (newsletterForm) {

    newsletterForm.addEventListener("submit", event => {

      event.preventDefault();


      const emailInput =
        newsletterForm.querySelector(
          'input[type="email"]'
        );


      if (!emailInput) return;


      const email = emailInput.value.trim();


      if (!email) {

        showToast(
          "Please enter your email address"
        );

        return;

      }


      showToast(
        "Welcome to Dreamscape ✦"
      );


      newsletterForm.reset();

    });

  }


  /* =======================================================
     HERO SEARCH
  ======================================================= */

  const heroSearch =
    document.querySelector(".hero-search");


  if (heroSearch) {

    heroSearch.addEventListener("submit", event => {

      event.preventDefault();

    });


    const heroSearchButton =
      heroSearch.querySelector("button");


    const heroSearchInput =
      heroSearch.querySelector("input");


    if (heroSearchButton) {

      heroSearchButton.addEventListener(
        "click",
        () => {

          const value =
            heroSearchInput?.value.trim();


          if (!value) {

            showToast(
              "Enter a destination to explore"
            );

            return;

          }


          if (destinationSearch) {
            destinationSearch.value = value;
          }


          openSearch();

        }
      );

    }

  }


  /* =======================================================
     SCROLL REVEAL
  ======================================================= */

  const revealElements = document.querySelectorAll(
    ".section-heading, .destination-card, .experience-card, .adventure-card, .filter-card, .story-card, .split-image, .split-content, .planner-box"
  );


  revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(25px)";
    element.style.transition =
      "opacity .7s ease, transform .7s ease";

  });


  const revealObserver =
    new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform =
              "translateY(0)";

            revealObserver.unobserve(
              entry.target
            );

          }

        });

      },
      {
        threshold: 0.12
      }
    );


  revealElements.forEach(element => {

    revealObserver.observe(element);

  });


  /* =======================================================
     BACK TO TOP
  ======================================================= */

  function handleBackToTop() {

    if (!backToTop) return;


    if (window.scrollY > 700) {

      backToTop.classList.add("show");

    } else {

      backToTop.classList.remove("show");

    }

  }


  window.addEventListener(
    "scroll",
    handleBackToTop
  );


  handleBackToTop();


  if (backToTop) {

    backToTop.addEventListener("click", () => {

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    });

  }


  /* =======================================================
     ACTIVE NAVIGATION ON SCROLL
  ======================================================= */

  const sections = document.querySelectorAll(
    "main section[id]"
  );


  const navLinks =
    document.querySelectorAll(
      ".nav-link"
    );


  function updateActiveNavigation() {

    let currentSection = "";


    sections.forEach(section => {

      const sectionTop =
        section.offsetTop - 160;


      if (
        window.scrollY >= sectionTop
      ) {

        currentSection =
          section.getAttribute("id");

      }

    });


    navLinks.forEach(link => {

      link.classList.remove("active");


      const href =
        link.getAttribute("href");


      if (
        href === `#${currentSection}`
      ) {

        link.classList.add("active");

      }

    });

  }


  window.addEventListener(
    "scroll",
    updateActiveNavigation
  );


  updateActiveNavigation();


  /* =======================================================
     DESTINATION CARD CLICK
  ======================================================= */

  const cardArrows =
    document.querySelectorAll(
      ".card-arrow"
    );


  cardArrows.forEach(arrow => {

    arrow.addEventListener("click", event => {

      const card =
        arrow.closest(
          ".destination-card"
        );


      if (!card) return;


      const title =
        card.querySelector("h3")
          ?.textContent.trim();


      if (title) {

        event.preventDefault();

        showToast(
          `${title} is ready to explore`
        );

      }

    });

  });


  /* =======================================================
     GENERAL DEMO LINKS
  ======================================================= */

  const demoLinks =
    document.querySelectorAll(
      'a[href="#"]'
    );


  demoLinks.forEach(link => {

    link.addEventListener("click", event => {

      event.preventDefault();

      const text =
        link.textContent.trim();


      if (
        text &&
        !text.includes("Explore")
      ) {

        showToast(
          "This Dreamscape experience is coming soon ✦"
        );

      }

    });

  });


  /* =======================================================
     PARALLAX HERO
  ======================================================= */

  const hero =
    document.querySelector(".hero");


  if (
    hero &&
    !window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {

    window.addEventListener(
      "scroll",
      () => {

        const scroll =
          window.scrollY;


        if (scroll < window.innerHeight) {

          hero.style.backgroundPosition =
            `center ${scroll * 0.35}px`;

        }

      },
      {
        passive: true
      }
    );

  }


  /* =======================================================
     PREVENT FORM ENTER FROM BREAKING UI
  ======================================================= */

  document.querySelectorAll(
    "input"
  ).forEach(input => {

    input.addEventListener(
      "keydown",
      event => {

        if (
          event.key === "Enter" &&
          input.closest(".hero-search")
        ) {

          event.preventDefault();

        }

      }
    );

  });


  /* =======================================================
     INITIAL STATE
  ======================================================= */

  showReview(0);

});