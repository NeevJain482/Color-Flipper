let display = document.getElementById("display");
let btn = document.getElementById("change-color");
let background = document.getElementById('background');

let char = [
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
];

btn.addEventListener("click", () => {
  let color = "#";
  for (let i = 0; i < 6; i++) {
    let randomChar = char[Number(Math.floor(Math.random() * char.length))];
    color += randomChar;
  }
  display.innerText = color;
  background.style.background = `${color}`
});
