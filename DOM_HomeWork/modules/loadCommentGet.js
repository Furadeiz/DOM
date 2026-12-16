// Get запрос

import { upDateCommentData } from './comments.js'
import { renderComment } from './renderComment.js'

export function loadCommentGet() {
    fetch(`https://wedev-api.sky.pro/api/v1/furadeiz/comments`)
        .then((response) => {
            return response.json()
        })
        .then((data) => {
            upDateCommentData(data.comments)
            renderComment()
        })
}
//
