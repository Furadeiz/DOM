import {commentsData} from "./comments.js"


const inputComment = document.querySelector('.add-form-text');

export const initShowTextListeners = () => {
    const elementTextComments = document.querySelectorAll(".comment")

    for (const elementTextComment of elementTextComments) {
        elementTextComment.addEventListener("click", () => {

            const index = elementTextComment.dataset.index;
            const comment = commentsData[index];

            if (comment) {
                if (event.target.closest('.like-button')) return;
                inputComment.value = `@${comment.name}`
                inputComment.focus();
            }

        });
    }

}