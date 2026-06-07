(function () {
  function init() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const info = document.getElementById("contactInfo");
    const V = window.Validators;

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = form.querySelector("#contactName").value;
      const email = form.querySelector("#contactEmail").value;
      const message = form.querySelector("#contactMsg").value;

      let ok = true;

      if (!V.required(name)) { V.setError("contactName", "Nom obligatoire"); ok = false; }
      else V.clearError("contactName");

      if (!V.required(email)) { V.setError("contactEmail", "Email obligatoire"); ok = false; }
      else if (!V.validEmail(email)) { V.setError("contactEmail", "Email invalide"); ok = false; }
      else V.clearError("contactEmail");

      if (!V.required(message)) { V.setError("contactMsg", "Message obligatoire"); ok = false; }
      else V.clearError("contactMsg");

      if (!ok) return;

      if (info) info.textContent = "Message envoyé ✓ (simulation)";
      form.reset();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
