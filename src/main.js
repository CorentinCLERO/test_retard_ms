import "./assets/css/app.scss";
import "./lib/logo";
import { ConsoleRedirect } from "./lib/console";

const consoleUi = new ConsoleRedirect("#console-box");

document.querySelector(".btn-clear").addEventListener("click", () => {
  consoleUi.clear();
});

const period = 1000;
let last = performance.now();

const id = setInterval(() => {
  const now = performance.now();
  console.log("retard (ms) =", Math.round(now - last - period));
  last = now;
}, period);


document.addEventListener('beforeunload', () => {
  clearInterval(id);
});
