function toggleTheme() {
  const btn = document.querySelector(".theme-btn");
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
  btn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
}

function calculateSIP() {
  let p = +sipAmount.value;
  let r = +sipRate.value / 12 / 100;
  let n = +sipYears.value * 12;

  let invested = p * n;
  let future = p * ((Math.pow(1+r,n)-1)/r)*(1+r);
  let returns = future - invested;

  sipResult.innerHTML = `
    <b>Total Invested:</b> ₹${invested.toFixed(0)}<br>
    <b>Expected Returns:</b> ₹${returns.toFixed(0)}<br>
    <b>Final Value:</b> ₹${future.toFixed(0)}
  `;
}

function calculateLumpsum() {
  let p = +lumpAmount.value;
  let r = +lumpRate.value / 100;
  let t = +lumpYears.value;

  let future = p * Math.pow(1+r,t);
  let returns = future - p;

  lumpResult.innerHTML = `
    <b>Total Invested:</b> ₹${p.toFixed(0)}<br>
    <b>Expected Returns:</b> ₹${returns.toFixed(0)}<br>
    <b>Final Value:</b> ₹${future.toFixed(0)}
  `;
}
function setIndianYear() {
  const now = new Date();
  const istOffset = 5.5 * 60 * 60 * 1000; // IST = UTC +5:30
  const istTime = new Date(now.getTime() + istOffset);
  document.getElementById("year").textContent = istTime.getFullYear();
}

setIndianYear();
