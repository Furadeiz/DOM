import { commentsData } from './comments.js'
import { sanitizeHTML } from './sanitize.js'
import { initShowTextListeners } from './init_show.js'
import { list, button } from './modules/events.js'

const list = document.querySelector('.comments')

export const renderComment = () => {
    list.innerHTML = ''

    // переборка масива с данными
    commentsData.forEach((comment, index) => {
        const li = document.createElement(`li`)
        li.className = `comment`
        li.dataset.index = index

        //Тернарная проверка для проверки класса
        const likeClass = comment.isLiked
            ? 'like-button active-like'
            : 'like-button'

        li.innerHTML = `
        <div class="comment-header" data-index="${index}">
            <div>${sanitizeHTML(comment.name)}</div>
            <div>${comment.data}</div>
        </div>
        <div class="comment-body">
            <div class="comment-text">${sanitizeHTML(comment.text)}</div>
        </div>
        <div class="comment-footer">
            <div class="likes">
                <span class="likes-counter">${comment.likes}</span>
                <button class="${likeClass}" data-index="${index}"></button>
            </div>
        </div>
        `
        list.appendChild(li)
    })
    initShowTextListeners()
}
