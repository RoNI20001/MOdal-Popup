document.querySelectorAll("[class^='succes']").forEach(box => {
    const closeBtn = box.querySelector(".close");

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        box.style.display = "none";

        setTimeout(() => {
          box.style.display = "";
        }, 600);
      });
    }
});
document.querySelectorAll("[class^='Popups']").forEach(box => {
    const closeBtn = box.querySelector(".close");

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        box.style.display = "none";

        setTimeout(() => {
          box.style.display = "";

        }, 600);
      });
    }
});
document.querySelectorAll("[class^='project']").forEach(box => {
    const closeBtn = box.querySelector(".close");

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        box.style.display = "none";

        setTimeout(() => {
          box.style.display = "";
        }, 600);
      });
    }
});
document.querySelectorAll("[class^='rite']").forEach(box => {
    const closeBtn = box.querySelector(".close");

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        box.style.display = "none";

        setTimeout(() => {
          box.style.display = "";
        }, 600);
      });
    }
});
document.querySelectorAll("[class^='models']").forEach(box => {
    const closeBtn = box.querySelector(".close");

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        box.style.display = "none";

        setTimeout(() => {
          box.style.display = "";
        }, 600);
      });
    }
});



// =================================================================

  document.querySelectorAll(".reject").forEach((btn, index) => {
    btn.addEventListener("click", () => {
      alert("Rejected ");
    });
  });
  
  document.querySelectorAll(".accept").forEach((btn, index) => {
    btn.addEventListener("click", () => {
      alert("accepted");
    });
  });
  document.querySelectorAll(".Continue").forEach((btn, index) => {
    btn.addEventListener("click", () => {
      alert("it's Continue");
    });
  });
  document.querySelectorAll(".Thanks").forEach((btn, index) => {
    btn.addEventListener("click", () => {
      alert("welcome, Thanks!");
    });
  });
  document.querySelectorAll(".Nope").forEach((btn, index) => {
    btn.addEventListener("click", () => {
      alert("it's ok");
    });
  });
  document.querySelectorAll(".agree").forEach((btn, index) => {
    btn.addEventListener("click", () => {
      alert("it's agreed");
    });
  });
  document.querySelectorAll(".changes").forEach((btn, index) => {
    btn.addEventListener("click", () => {
      alert("it's changesed");
    });
  });
  document.querySelectorAll(".Subscribe").forEach((btn, index) => {
    btn.addEventListener("click", () => {
      alert("Subscribed");
    });
  });