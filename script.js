const add = document.querySelector("#plus");
const rest = document.querySelector("#rest");
const restart = document.querySelector("#restart");

const count = document.querySelector("#count");
let countValue = Number(count.textContent);

add.addEventListener("click", function () {
  countValue++;
  count.textContent = countValue;
});
rest.addEventListener("click", function () {
  countValue--;

  count.textContent = countValue;
});
restart.addEventListener("click", function () {
  countValue = 0;

  count.textContent = countValue;
});
