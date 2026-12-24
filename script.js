import { renderComment } from "./modules/renderComment.js";
import { commentsData } from "./modules/comments.js";
import { loadCommentGet } from "./modules/loadCommentGet.js";
import { delay } from "./modules/delay.js";
import { clearSavedValues } from "./modules/formState.js";
import { updateAuthUI, initAuthUI, openAuthModal } from "./modules/authUI.js";
import { initStorageSync } from "./modules/storageSync.js";
import { hosting, logout, isAuth } from "./modules/auth.js";
clearSavedValues();
initAuthUI();
updateAuthUI();
initStorageSync();
loadCommentGet();

const button = document.querySelector(".add-form-button");
const list = document.querySelector(".comments");
const inputName = document.querySelector(".add-form-name");
const inputComment = document.querySelector(".add-form-text");

list.addEventListener("click", (event) => {
  event.stopPropagation();
  const likeButton = event.target.closest(".like-button");
  if (!likeButton) return;
  const index = likeButton.dataset.index;
  const comment = commentsData[index];
  if (comment.isLikeLoading) return;
  comment.isLikeLoading = true;
  renderComment();
  delay(2000).then(() => {
    comment.likes = comment.isLiked ? comment.likes - 1 : comment.likes + 1;
    comment.isLiked = !comment.isLiked;
    comment.isLikeLoading = false;
    renderComment();
  });
});

// Отправка комментария
button.addEventListener("click", () => {
  if (!isAuth()) {
    openAuthModal();
    return;
  }

  const name = inputName.value.trim();
  const text = inputComment.value.trim();

  if (!name || !text) {
    inputName.style.border = !name ? "1px solid red" : "";
    inputComment.style.border = !text ? "1px solid red" : "";
    return;
  }

  const token = localStorage.getItem("token");

  button.disabled = true;
  button.textContent = "Комментарий добавляется ...";

  fetch(`${hosting}/comments`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ name, text }),
  })
    .then((response) => {
      if (response.status === 401) {
        logout();
        updateAuthUI();
        throw new Error("Unauthorized");
      }
      if (response.status === 500) throw new Error("Сервер упал");
      if (response.status === 400) throw new Error("Плохой запрос");
      return response.json();
    })
    .then(() => {
      inputName.value = "";
      inputComment.value = "";
      clearSavedValues();
      loadCommentGet();
    })
    .catch((error) => {
      if (error.message === "Сервер упал") {
        alert("Произошла ошибка, попробуйте позже");
        return;
      }
      if (error.message === "Плохой запрос") {
        alert("Ты сделал ошибку в запросе, исправь данные и попробуй снова");
        return;
      }
      if (error.message === "Unauthorized") {
        alert("Сессия истекла, войдите заново");
        return;
      }
      alert("Проверьте подключение к интернету");
      console.error(error);
    })
    .finally(() => {
      button.disabled = false;
      button.textContent = "Написать";
    });
});
