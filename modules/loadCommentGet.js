// Get зпрос
export function loadCommentGet() {
  return fetch(`https://wedev-api.sky.pro/api/v1/furadeiz/comments`)
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      upDateCommentData(data.comments);
      renderComment();
    });
}
