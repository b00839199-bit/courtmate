// Listener 1 - write into the page
const title = document.querySelector(".founder-title");
const helloButton = document.querySelector(".hello-button");

function sayHello() {
  title.textContent = "Hello, nice to meet you!";
}

helloButton.addEventListener("click", sayHello);

// Listener 2 - read from the page, then use the clipboard
const email = document.querySelector(".email");
const copyButton = document.querySelector(".copy-email");

function copyEmail() {
  navigator.clipboard.writeText(email.textContent);
  copyButton.textContent = "Copied!";

  setTimeout(function () {
    copyButton.textContent = "Copy my email";
  }, 2000);
}

copyButton.addEventListener("click", copyEmail);
