const email = document.getElementById("email");
const formulario = document.getElementById("formulario");
const error = document.getElementById("error");

const validacionEmail = (e) => {
  e.preventDefault();
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const valorEmail = email.value.trim();

  if (!regex.test(valorEmail)) {
    error.classList.add("error");
    error.classList.remove("success");
    email.classList.add("form__input__error");
    return;
  }

  error.classList.add("success");
  error.classList.remove("error");
  email.classList.remove("form__input__error");

  email.value = "";
};

formulario.addEventListener("submit", validacionEmail);
