export const commentsData = [
    {
        author: { name: 'Глеб Фокин' },
        data: `12.02.22 12:18`,
        text: `Это будет первый коментарий на этом странице`,
        likes: 3,
        isLiked: false,
    },
    {
        author: { name: 'Варвара Н.' },
        data: `13.02.22 19:22`,
        text: `Мне нравится как оформлена эта страница! ❤️`,
        likes: 75,
        isLiked: true,
    },
]

export const upDateCommentData = (newCommentData) => {
    commentsData.length = 0
    commentsData.push(...newCommentData)
}
