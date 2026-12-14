import { renderComment } from './modules/renderComment.js'
import { commentsData, upDateCommentData } from './modules/comments.js'

const button = document.querySelector('.add-form-button')
const list = document.querySelector('.comments')
const inputName = document.querySelector('.add-form-name')
const inputComment = document.querySelector('.add-form-text')

// функция рендэра

fetch(`https://wedev-api.sky.pro/api/v1/furadeiz/comments`)
    .then((response) => {
        return response.json()
    })
    .then((data) => {
        upDateCommentData(data.comments)
        renderComment()
    })

list.addEventListener('click', (event) => {
    event.stopPropagation()
    const likeButton = event.target.closest('.like-button')

    if (!likeButton) return

    const index = likeButton.dataset.index

    if (commentsData[index]) {
        if (commentsData[index].isLiked) {
            commentsData[index].isLiked = false
            commentsData[index].likes -= 1
        } else {
            commentsData[index].isLiked = true
            commentsData[index].likes += 1
        }
        renderComment()
    }
})

button.addEventListener(`click`, () => {
    const name = inputName.value.trim()
    const text = inputComment.value.trim()

    if (!name || !text) {
        inputName.style.border = !name ? '1px solid red' : ''
        inputComment.style.border = !text ? '1px solid red' : ''
        return
    }

    fetch(`https://wedev-api.sky.pro/api/v1/furadeiz/comments`, {
        method: 'POST',
        body: JSON.stringify({ name, text }),
    })
        .then((response) => {
            return response.json()
        })
        .then(() => {
            const newComment = {
                author: { name: name },
                text: text,
                date: new Date().toLocaleString().slice(0, -3),
                likes: 0,
                isLiked: false,
            }

            commentsData.push(newComment)

            inputName.value = ''
            inputComment.value = ''

            renderComment()
        })
})
