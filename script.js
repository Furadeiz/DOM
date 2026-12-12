import {renderComment} from "./modules/renderComment.js"
import {commentsData} from "./modules/comments.js"



const button = document.querySelector('.add-form-button');
const list = document.querySelector('.comments');
const inputName = document.querySelector('.add-form-name');
const inputComment = document.querySelector('.add-form-text');



// функция рендэра



renderComment();


list.addEventListener("click", (event) => {
    event.stopPropagation();
    const likeButton = event.target.closest('.like-button');

    if (!likeButton) return; 
    
    const index = likeButton.dataset.index;

    if (commentsData[index]) {
        if (commentsData[index].isLiked) {
            commentsData[index].isLiked = false;
            commentsData[index].likes -= 1;
        } else {
            commentsData[index].isLiked = true;
            commentsData[index].likes += 1;
        }
        renderComment();
    }
});

button.addEventListener(`click`, () => {
    const name = inputName.value.trim();
    const text = inputComment.value.trim();

    commentsData.push({
        name : name,
        data : new Date().toLocaleString().slice(0, -3),
        text : text,
        likes: 0,
        isLiked : false,
    });

    inputName.value = "";
    inputComment.value = "";

    renderComment();
});
