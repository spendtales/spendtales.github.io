/* =========================================================
   SPEND TALES
   Shared Site Behaviour
   ========================================================= */

(function () {

  const menuButtons =
    document.querySelectorAll(".mobile-nav-toggle");


  if (!menuButtons.length) {
    return;
  }


  menuButtons.forEach((button) => {

    const menuId =
      button.getAttribute("aria-controls");


    if (!menuId) {
      return;
    }


    const menu =
      document.getElementById(menuId);


    if (!menu) {
      return;
    }


    /* -------------------------
       Open / close menu
       ------------------------- */

    function openMenu() {

      menu.classList.add("mobile-nav-open");

      button.setAttribute(
        "aria-expanded",
        "true"
      );

      button.setAttribute(
        "aria-label",
        "Close navigation"
      );

    }


    function closeMenu() {

      menu.classList.remove(
        "mobile-nav-open"
      );

      button.setAttribute(
        "aria-expanded",
        "false"
      );

      button.setAttribute(
        "aria-label",
        "Open navigation"
      );

    }


    function toggleMenu() {

      const isOpen =
        button.getAttribute(
          "aria-expanded"
        ) === "true";


      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }

    }


    /* -------------------------
       Toggle button
       ------------------------- */

    button.addEventListener(
      "click",
      toggleMenu
    );


    /* -------------------------
       Close after link click
       ------------------------- */

    menu
      .querySelectorAll("a")
      .forEach((link) => {

        link.addEventListener(
          "click",
          closeMenu
        );

      });


    /* -------------------------
       Escape closes menu
       ------------------------- */

    document.addEventListener(
      "keydown",
      (event) => {

        if (
          event.key === "Escape" &&
          button.getAttribute(
            "aria-expanded"
          ) === "true"
        ) {

          closeMenu();

          button.focus();

        }

      }
    );


    /* -------------------------
       Click outside closes menu
       ------------------------- */

    document.addEventListener(
      "click",
      (event) => {

        const isOpen =
          button.getAttribute(
            "aria-expanded"
          ) === "true";


        if (!isOpen) {
          return;
        }


        if (
          menu.contains(event.target) ||
          button.contains(event.target)
        ) {
          return;
        }


        closeMenu();

      }
    );


    /* -------------------------
       Reset when returning
       to desktop
       ------------------------- */

    window.addEventListener(
      "resize",
      () => {

        if (
          window.innerWidth > 850
        ) {

          closeMenu();

        }

      }
    );

  });

})();// Spend Tales global module
