const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// Populate dropdowns
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let opt = document.createElement("option");
    opt.value = currCode;
    opt.innerText = currCode;
    if (select.name === "from" && currCode === "USD") opt.selected = true;
    else if (select.name === "to" && currCode === "INR") opt.selected = true;
    select.append(opt);
  }
  select.addEventListener("change", (e) => updateFlag(e.target));
}

// Update exchange rate
const updateExchangeRate = async () => {
  let amtInput = document.querySelector(".amount input");
  let amtVal = amtInput.value;
  if (!amtVal || amtVal < 1) {
    amtVal = 1;
    amtInput.value = "1";
  }

  const base = fromCurr.value.toLowerCase();
  const target = toCurr.value.toLowerCase();
  const primary = `${BASE_URL}/${base}.json`;
  const fallback = `https://latest.currency-api.pages.dev/v1/currencies/${base}.json`;

  let data;
  try {
    let res = await fetch(primary);
    if (!res.ok) throw new Error("Primary URL failed");
    data = await res.json();
  } catch {
    let res = await fetch(fallback);
    data = await res.json();
  }

  const rate = data[base][target];
  const finalAmount = (amtVal * rate).toFixed(2);
  msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
};

// Update flag
const updateFlag = (element) => {
  const code = element.value;
  const country = countryList[code];
  const img = element.parentElement.querySelector("img");
  img.src = `https://flagsapi.com/${country}/flat/64.png`;
};

// Button click
btn.addEventListener("click", (e) => {
  e.preventDefault();
  updateExchangeRate();
});

// Swap currencies on arrow icon click
const swapIcon = document.querySelector(".fa-arrow-right-arrow-left");

swapIcon.addEventListener("click", () => {
  let temp = fromCurr.value;
  fromCurr.value = toCurr.value;
  toCurr.value = temp;

  updateFlag(fromCurr);
  updateFlag(toCurr);
  updateExchangeRate();
});

// Run on load
window.addEventListener("load", () => {
  updateExchangeRate();
  updateFlag(fromCurr);
  updateFlag(toCurr);
});
