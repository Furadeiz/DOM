import { updateAuthUI } from "./authUI.js";
import { loadCommentGet } from "./loadCommentGet.js";

export const initStorageSync = () => {
  window.addEventListener("storage", (event) => {
    if (event.key === "token") {
      updateAuthUI();
      loadCommentGet();
    }
  });
};
