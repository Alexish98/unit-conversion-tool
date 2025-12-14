// Unit selector menu

const tempBtn = document.getElementById("tempBtn");
const weightBtn = document.getElementById("weightBtn");
const distanceBtn = document.getElementById("distanceBtn");
const speedBtn = document.getElementById("speedBtn");
const btnsArray = [tempBtn, weightBtn, distanceBtn, speedBtn];

const tempCard = document.getElementById("temperature-card");
const weightCard = document.getElementById("weight-card");
const distanceCard = document.getElementById("distance-card");
const speedCard = document.getElementById("speed-card");

const tempConvert = document.getElementById("temp-convert-button");
const weightConvert = document.getElementById("weight-convert-button");
const distanceConvert = document.getElementById("distance-convert-button");
const speedConvert = document.getElementById("speed-convert-button");

const farInput = document.getElementById("farenheit-input");
const celsInput = document.getElementById("celsius-input");
const lbsInput = document.getElementById("pounds-input");
const kgInput = document.getElementById("kilos-input");
const milesInput = document.getElementById("miles-input");
const kmInput = document.getElementById("kilometers-input");
const mphInput = document.getElementById("miles-per-hour-input");
const kphInput = document.getElementById("kilometers-per-hour-input");

const inputArray = [farInput, celsInput, lbsInput, kgInput, milesInput, kmInput, mphInput, kphInput];

const units = [
  {
    button: tempBtn,
    card: tempCard,
    convert: tempConvert
  },
  {
    button: weightBtn,
    card: weightCard,
    convert: weightConvert
  },
  {
    button: distanceBtn,
    card: distanceCard,
    convert: distanceConvert
  },
  {
    button: speedBtn,
    card: speedCard,
    convert: speedConvert
  }
];

units.forEach(unit => {
  unit.button.addEventListener("click", () => {
    units.forEach(u => {
      u.button.classList.remove("selectedBtn");
      u.card.classList.add("hidden");
    });
    unit.button.classList.add("selectedBtn");
    unit.card.classList.remove("hidden");
  });
});

inputArray.forEach(input => {
  input.addEventListener("focus", () => {
    inputArray.forEach(inp => {
      inp.value = "";
    });
    input.value = "";
  });
});

function fToC () {  
  celsInput.value = ((farInput.value - 32) * 5 / 9).toFixed(1);
}

function cToF () {
  farInput.value = ((celsInput.value * 9 / 5) + 32).toFixed(1);
}

function lbsToKg () {
  kgInput.value = (lbsInput.value * 0.45359237).toFixed(2);
}

function kgToLbs() {
  lbsInput.value = (kgInput.value * 2.20462).toFixed(2);
}

function milesToKilometers() {
  kmInput.value = (milesInput.value * 1.60934).toFixed(2);
}

function kilometersToMiles() {
  milesInput.value = (kmInput.value / 1.60934).toFixed(2);
}

function mphToKph() {
  kphInput.value = (mphInput.value * 1.60934).toFixed(2);
}

function kphToMph() {
  mphInput.value = (kphInput.value / 1.60934).toFixed(2);
}

//The part where I try to make the buttons do stuff

tempConvert.addEventListener("click", () => {
  if (farInput.value !== "") {
    fToC();
  } else {
    cToF();
  }
});

weightConvert.addEventListener("click", () => {
  if (lbsInput.value !== "") {
    lbsToKg();
  } else {
    kgToLbs();
  }
});

distanceConvert.addEventListener("click", () => {
  if (milesInput.value !== "") {
    milesToKilometers();
  } else {
    kilometersToMiles();
  }
});

speedConvert.addEventListener("click", () => {
  if (mphInput.value !== "") {
    mphToKph();
  } else {
    kphToMph();
  }
});

