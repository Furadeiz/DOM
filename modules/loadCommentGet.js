// Get запрос

import { upDateCommentData } from "./comments.js";
import { renderComment } from "./renderComment.js";
import { restoreFormValues } from "./formState.js";

export function loadCommentGet() {
  fetch(`https://wedev-api.sky.pro/api/v1/furadeiz/comments`)
    .then((response) => {
      if (response.status === 500) throw new Error("Сервер упал");
      if (!response.ok) throw new Error("Ошибка загрузки");
      return response.json();
    })
    .then((data) => {
      upDateCommentData(data.comments);
      renderComment();
      restoreFormValues();
    })
    .catch((error) => {
      console.error(error);
      if (error.message === "Сервер упал") {
        alert("Произошла ошибка на сервере, попробуйте позже");
      } else {
        alert("Не удалось загрузить комментарии. Проверьте интернет.");
      }
    });
}
//
