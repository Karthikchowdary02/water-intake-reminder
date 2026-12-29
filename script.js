const $ = (id) => document.getElementById(id);
const today = () => new Date().toDateString();

let data = JSON.parse(localStorage.getItem("water")) || { date: today(), glasses: 0, goal: 8 };
let timer;

function render() {
  if (data.date !== today()) data = { ...data, date: today(), glasses: 0 }; // new day
  localStorage.setItem("water", JSON.stringify(data));
  $("count").textContent = `${data.glasses} / ${data.goal} glasses`;
  $("bar").max = data.goal;
  $("bar").value = data.glasses;
  $("goal").value = data.goal;
}

function remind() {
  render();
  if (data.glasses >= data.goal) return;
  $("message").textContent = "💧 Time to drink water!";
  try {
    if (Notification.permission === "granted") new Notification("Time to drink water! 💧");
  } catch {} // some phone browsers don't support this
}

$("drink").onclick = () => {
  render();
  data.glasses++;
  $("message").textContent = data.glasses >= data.goal ? "🎉 Goal reached!" : "Well done!";
  render();
};

$("undo").onclick = () => {
  data.glasses = Math.max(data.glasses - 1, 0);
  render();
};

$("goal").onchange = () => {
  data.goal = Math.max(Number($("goal").value) || 8, 1);
  render();
};

$("start").onclick = async () => {
  const minutes = Math.min(Math.max(Number($("minutes").value) || 60, 1), 240);
  if ("Notification" in window) await Notification.requestPermission();
  clearInterval(timer);
  timer = setInterval(remind, minutes * 60000);
  $("message").textContent = `Reminders set every ${minutes} minutes. Keep this tab open.`;
};

render();