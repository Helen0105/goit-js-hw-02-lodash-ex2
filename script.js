const box = document.querySelector("#box");
const move = _.debounce((x, y) => {
  box.style.left = x + "px";
  box.style.top = y + "px";
}, 100);

document.addEventListener("mousemove", (event) => {
  move(event.clientX, event.clientY);
});