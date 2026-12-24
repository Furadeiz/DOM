import { isAuth, getAuth, logout, login, register } from "./auth.js";
import { loadCommentGet } from "./loadCommentGet.js";
import {} from "./auth.js";

const authModal = document.querySelector("#authModal");
const authForm = document.querySelector("#authForm");
const authLogin = document.querySelector("#authLogin");
const authPassword = document.querySelector("#authPassword");
const authName = document.querySelector("#authName");
const authSubmit = document.querySelector("#authSubmit");
const authClose = document.querySelector("#authClose");
const switchModeBtn = document.querySelector("#switchMode");
const authTitle = document.querySelector("#authTitle");
const logoutBtn = document.querySelector("#logoutBtn");
const form = document.querySelector(".add-form");
const inputName = document.querySelector(".add-form-name");
const inputComment = document.querySelector(".add-form-text");
const addButton = document.querySelector(".add-form-button");

let isRegisterMode = false;

export const openAuthModal = () => {
  authModal.classList.remove("hidden");
};
export const closeAuthModal = () => {
  authModal.classList.add("hidden");
};

export const updateAuthUI = () => {
  const { userName } = getAuth();

  if (isAuth()) {
    logoutBtn.classList.remove("hidden");
    logoutBtn.textContent = `Выйти (${userName})`;
    form.classList.remove("hidden"); // форма доступна
    inputName.removeAttribute("readonly");
    inputComment.removeAttribute("readonly");
    addButton.disabled = false;
  } else {
    logoutBtn.classList.add("hidden");
    form.classList.remove("hidden"); // форма видна, но readonly
    inputName.setAttribute("readonly", true);
    inputComment.setAttribute("readonly", true);
    addButton.disabled = false;
    addButton.title = "Войдите, чтобы оставить комментарий";
  }
};

const toggleMode = () => {
  isRegisterMode = !isRegisterMode;
  if (isRegisterMode) {
    authTitle.textContent = "Регистрация";
    authName.classList.remove("hidden");
    authSubmit.textContent = "Зарегистрироваться";
    switchModeBtn.textContent = "Войти";
  } else {
    authTitle.textContent = "Вход";
    authName.classList.add("hidden");
    authSubmit.textContent = "Войти";
    switchModeBtn.textContent = "Зарегистрироваться";
  }
};

export const initAuthUI = () => {
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      logout();
      updateAuthUI();
      loadCommentGet();
    });
  }

  if (authClose) {
    authClose.addEventListener("click", closeAuthModal);
  }

  if (switchModeBtn) {
    switchModeBtn.addEventListener("click", toggleMode);
  }

  if (authForm) {
    authForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const loginValue = authLogin.value.trim();
      const password = authPassword.value.trim();
      const name = authName.value.trim();

      const promise = isRegisterMode
        ? register(loginValue, name, password)
        : login(loginValue, password);

      promise
        .then(() => {
          closeAuthModal();
          updateAuthUI();
          loadCommentGet();
        })
        .catch((error) => {
          alert(error.message);
        });
    });
  }
};
