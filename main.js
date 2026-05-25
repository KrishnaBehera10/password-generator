const form = document.querySelector("form");
const totallength = document.querySelector(".length");
const input = document.querySelector(".input");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const number = document.getElementById("number");
const symbol = document.getElementById("symbol");

const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lower = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()";

let value = "";

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (uppercase.checked) {
    value += upper;
  }
  if (lowercase.checked) {
    value += lower;
  }
  if (number.checked) {
    value += numbers;
  }
  if (symbol.checked) {
    value += symbols;
  }

  if (!value) return;

  let password = "";

  for (let i = 0; i < totallength.value; i++) {
    const randompass = Math.floor(Math.random() * value.length);

    password += value[randompass];
  }
  input.value = password;
});

const copy = document.querySelector(".copy-btn");

copy.addEventListener("click", () => {
  if (!input.value) {
    alert("Generate First");
    return;
  }
  navigator.clipboard.writeText(input.value);

  alert("Copy Successful");
});
