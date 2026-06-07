(function () {
  const USERS_KEY = "miniUsers_v1";
  const SESSION_KEY = "miniSession_v1";

  function loadUsers() {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function setSession(userEmail) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ email: userEmail, at: Date.now() }));
  }

  function getSession() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    } catch {
      return null;
    }
  }

  function validateRegister(form) {
    const V = window.Validators;

    const firstName = form.querySelector("#firstName").value;
    const lastName = form.querySelector("#lastName").value;
    const email = form.querySelector("#regEmail").value;
    const phone = form.querySelector("#phone").value;
    const pass = form.querySelector("#regPassword").value;
    const confirm = form.querySelector("#confirmPassword").value;

    let ok = true;

    if (!V.required(firstName)) { V.setError("firstName", "Prénom obligatoire"); ok = false; } else V.clearError("firstName");
    if (!V.required(lastName)) { V.setError("lastName", "Nom obligatoire"); ok = false; } else V.clearError("lastName");

    if (!V.required(email)) { V.setError("regEmail", "Email obligatoire"); ok = false; }
    else if (!V.validEmail(email)) { V.setError("regEmail", "Email invalide"); ok = false; }
    else V.clearError("regEmail");

    if (!V.validPhone(phone)) { V.setError("phone", "Téléphone invalide"); ok = false; } else V.clearError("phone");

    if (!V.required(pass)) { V.setError("regPassword", "Mot de passe obligatoire"); ok = false; }
    else if (!V.validPassword(pass)) { V.setError("regPassword", "Mot de passe trop faible"); ok = false; }
    else V.clearError("regPassword");

    if (!V.required(confirm)) { V.setError("confirmPassword", "Confirmation obligatoire"); ok = false; }
    else if (confirm !== pass) { V.setError("confirmPassword", "Les mots de passe ne correspondent pas"); ok = false; }
    else V.clearError("confirmPassword");

    return ok;
  }

  function validateLogin(form) {
    const V = window.Validators;

    const email = form.querySelector("#loginEmail").value;
    const pass = form.querySelector("#loginPassword").value;

    let ok = true;

    if (!V.required(email)) { V.setError("loginEmail", "Email obligatoire"); ok = false; }
    else if (!V.validEmail(email)) { V.setError("loginEmail", "Email invalide"); ok = false; }
    else V.clearError("loginEmail");

    if (!V.required(pass)) { V.setError("loginPassword", "Mot de passe obligatoire"); ok = false; }
    else V.clearError("loginPassword");

    return ok;
  }

  function initRegister() {
    const form = document.getElementById("registerForm");
    if (!form) return;

    const info = document.getElementById("registerInfo");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateRegister(form)) return;

      const users = loadUsers();
      const email = form.querySelector("#regEmail").value.trim().toLowerCase();

      if (users.some(u => u.email === email)) {
        info.textContent = "Cet email est déjà utilisé. Essaie la connexion.";
        return;
      }

      const newUser = {
        email,
        firstName: form.querySelector("#firstName").value.trim(),
        lastName: form.querySelector("#lastName").value.trim(),
        phone: form.querySelector("#phone").value.trim(),
        password: form.querySelector("#regPassword").value
      };

      users.push(newUser);
      saveUsers(users);
      setSession(email);

      info.textContent = "Compte créé ✓ Redirection vers le catalogue...";
      setTimeout(() => (location.href = "products.html"), 900);
    });
  }

  function initLogin() {
    const form = document.getElementById("loginForm");
    if (!form) return;

    const info = document.getElementById("loginInfo");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateLogin(form)) return;

      const email = form.querySelector("#loginEmail").value.trim().toLowerCase();
      const pass = form.querySelector("#loginPassword").value;

      const users = loadUsers();
      const user = users.find(u => u.email === email && u.password === pass);

      if (!user) {
        info.textContent = "Identifiants incorrects (démo).";
        return;
      }

      setSession(email);
      info.textContent = `Bienvenue ${user.firstName} ✓ Redirection...`;
      setTimeout(() => (location.href = "products.html"), 800);
    });

    const sess = getSession();
    if (sess && sess.email) {
      info.textContent = `Session active : ${sess.email} (démo)`;
    }
  }



function initTabs() {
  const tabLogin = document.getElementById("tabLogin");
  const tabRegister = document.getElementById("tabRegister");
  const panelLogin = document.getElementById("panelLogin");
  const panelRegister = document.getElementById("panelRegister");

  // Si on n'est pas sur signin.html, on ne fait rien
  if (!tabLogin || !tabRegister || !panelLogin || !panelRegister) return;

  function show(which) {
    const isLogin = which === "login";
    panelLogin.hidden = !isLogin;
    panelRegister.hidden = isLogin;

    tabLogin.setAttribute("aria-selected", String(isLogin));
    tabRegister.setAttribute("aria-selected", String(!isLogin));

    const target = isLogin ? panelLogin.querySelector("input") : panelRegister.querySelector("input");
    if (target) target.focus();
  }

  tabLogin.addEventListener("click", () => show("login"));
  tabRegister.addEventListener("click", () => show("register"));
}

 document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  initRegister();
  initLogin();
});

})();
