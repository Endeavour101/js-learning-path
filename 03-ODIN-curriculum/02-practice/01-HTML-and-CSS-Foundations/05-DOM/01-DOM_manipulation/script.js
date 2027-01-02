const container = document.querySelector("#container");

const content = document.createElement("div");
content.classList.add("content");
content.textContent = "This is the glorious text-content!";

container.appendChild(content);

const btn = document.querySelector("#btn");
/* btn.addEventListener("click", function (e) {
  console.log(e.target);
}); */

btn.addEventListener("click", function (e) {
  e.target.style.background = "blue";
});
