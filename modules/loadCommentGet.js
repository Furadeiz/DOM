// Get запрос

import { upDateCommentData } from "./comments.js";
import { renderComment } from "./renderComment.js";
import { hosting, getAuth, logout } from "./auth.js";
import { updateAuthUI } from "./authUI.js";

export function loadCommentGet() {
  const { token } = getAuth();

  const headers = {};

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  fetch(`${hosting}/comments`, { headers })
    .then((response) => {
      if (response.status === 401) {
        logout();
        updateAuthUI();
        throw new Error("Unauthorized");
      }
      if (!response.ok) throw new Error("Ошибка загрузки");
      return response.json();
    })
    .then((data) => {
      upDateCommentData(data.comments);
      renderComment();
    })
    .catch((error) => {
      if (error.message === "Unauthorized") {
        alert("Сессия истекла, войдите заново");
        return;
      }
      console.error(error);
      alert("Не удалось загрузить комментарии. Проверьте интернет.");
    });
}
