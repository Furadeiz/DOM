const inputName = document.querySelector(".add-form-name");
const inputComment = document.querySelector(".add-form-text");

let savedName = "";
let savedText = "";

inputName.addEventListener("input", () => {
  savedName = inputName.value;
});
inputComment.addEventListener("input", () => {
  savedText = inputComment.value;
});

export const restoreFormValues = () => {
  inputName.value = savedName;
  inputComment.value = savedText;
};

export const clearSavedValues = () => {
  savedName = "";
  savedText = "";
};
