(function () {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  const phoneRegex = /^(?:(?:\+|00)33\s?|0)\s?[1-9](?:[\s.-]?\d{2}){4}$/;
  const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

  function setError(inputId, msg) {
    const el = document.querySelector(`[data-error-for="${inputId}"]`);
    if (el) el.textContent = msg || "";
  }

  function clearError(inputId) {
    setError(inputId, "");
  }

  function required(value) {
    return String(value || "").trim().length > 0;
  }

  function validEmail(value) {
    return emailRegex.test(String(value || "").trim());
  }

  function validPhone(value) {
    const v = String(value || "").trim();
    if (!v) return true;
    return phoneRegex.test(v);
  }

  function validPassword(value) {
    return strongPasswordRegex.test(String(value || ""));
  }

  window.Validators = {
    setError,
    clearError,
    required,
    validEmail,
    validPhone,
    validPassword
  };
})();
