(function () {
  "use strict";

  var menuButton = document.querySelector(".menu-toggle");
  var mobileNav = document.querySelector("#mobile-nav");
  var roleTabs = Array.prototype.slice.call(document.querySelectorAll(".role-tab"));
  var rolePanel = document.querySelector("#role-panel");
  var roleLabel = document.querySelector("#role-label");
  var roleTitle = document.querySelector("#role-title");
  var roleDescription = document.querySelector("#role-description");
  var roleFeatures = document.querySelector("#role-features");
  var contactForm = document.querySelector("#contact-form");
  var formStatus = document.querySelector("#form-status");

  var roles = {
    parent: {
      label: "Panel rodzica",
      title: "Ważne informacje zawsze pod ręką.",
      description: "Terminarz dziecka, obecność, ogłoszenia i zmiany organizacyjne w jednym czytelnym widoku.",
      features: ["Aktualny terminarz i powiadomienia", "Historia frekwencji zawodnika", "Łatwy kontakt z akademią"]
    },
    player: {
      label: "Panel zawodnika",
      title: "Twój plan i rozwój w jednej aplikacji.",
      description: "Zawodnik widzi najbliższe zajęcia, wiadomości od trenerów oraz swoje postępy i aktywność.",
      features: ["Plan treningów i meczów", "Własna aktywność i frekwencja", "Komunikaty przeznaczone dla grupy"]
    },
    coach: {
      label: "Panel trenera",
      title: "Więcej czasu na trening, mniej na organizację.",
      description: "Trener szybko zarządza grupą, sprawdza obecność i przekazuje informacje do odpowiednich osób.",
      features: ["Zarządzanie terminarzem grupy", "Szybka kontrola obecności", "Komunikacja bez przeładowania"]
    },
    admin: {
      label: "Panel administratora",
      title: "Jeden widok całej organizacji.",
      description: "Administrator porządkuje strukturę akademii, zarządza dostępem i obserwuje aktywność grup.",
      features: ["Zarządzanie rolami i grupami", "Kontrola najważniejszych procesów", "Konfiguracja wersji akademii"]
    }
  };

  function closeMenu() {
    mobileNav.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Otwórz menu");
    document.body.classList.remove("menu-open");
  }

  menuButton.addEventListener("click", function () {
    var willOpen = mobileNav.hidden;
    mobileNav.hidden = !willOpen;
    menuButton.setAttribute("aria-expanded", String(willOpen));
    menuButton.setAttribute("aria-label", willOpen ? "Zamknij menu" : "Otwórz menu");
    document.body.classList.toggle("menu-open", willOpen);
  });

  mobileNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  roleTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var role = roles[tab.dataset.role];

      roleTabs.forEach(function (otherTab) {
        var isSelected = otherTab === tab;
        otherTab.classList.toggle("active", isSelected);
        otherTab.setAttribute("aria-selected", String(isSelected));
      });

      rolePanel.setAttribute("aria-labelledby", tab.id);
      roleLabel.textContent = role.label;
      roleTitle.textContent = role.title;
      roleDescription.textContent = role.description;
      roleFeatures.replaceChildren();

      role.features.forEach(function (feature) {
        var item = document.createElement("li");
        item.textContent = feature;
        roleFeatures.appendChild(item);
      });
    });

    tab.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
        return;
      }

      event.preventDefault();
      var currentIndex = roleTabs.indexOf(tab);
      var direction = event.key === "ArrowRight" ? 1 : -1;
      var nextIndex = (currentIndex + direction + roleTabs.length) % roleTabs.length;
      roleTabs[nextIndex].focus();
      roleTabs[nextIndex].click();
    });
  });

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formStatus.textContent = "To jest wersja demonstracyjna. Twoje dane nie zostały wysłane ani zapisane.";
    formStatus.classList.add("show");
    formStatus.setAttribute("tabindex", "-1");
    formStatus.focus();
  });

  document.querySelector("#year").textContent = new Date().getFullYear();
}());
