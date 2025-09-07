// <i class="fa-solid fa-sun"></i>
//<i class="fa-regular fa-moon"></i>

/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

/*
 <p id="conversion-length-text" class="conversion-text">
    <span>20 meter = 65.616 feet</span>
    <span>20 feet = 6.096 meters</span>
</p>


<p id="conversion-volume-text" class="conversion-text">
    <span> 20 pounds = 5.284 gallons </span>
    <span> 20 gallons = 75.708 liters </span>
</p>

<p id="conversion-mass-text" class="conversion-text">
    <span> 20 meter = 44.092 pounds </span>
    <span> 20 pounds = 9.072 kilos </span>
</p>
*/

const themeButton = document.getElementById("conversion-theme-btn");
const convertUnitButton = document.getElementById("conversion-btn");
const unitInput = document.getElementById("unit-input");
const body = document.querySelector("body");
const conversionLengthTextSpans = document.querySelectorAll(
  "#conversion-length-text span"
);
const conversionVolumeTextSpans = document.querySelectorAll(
  "#conversion-volume-text span"
);
const conversionMassTextSpans = document.querySelectorAll(
  "#conversion-mass-text span"
);
const conversionObj = {
  length: {
    feet: 0,
    meters: 0,
  },
  volume: {
    gallons: 0,
    liters: 0,
  },
  mass: {
    pounds: 0,
    kilos: 0,
  },
};

themeButton.addEventListener("click", (e) => {
  const theme = body.dataset.theme;

  if (theme === "light") {
    body.dataset.theme = "dark";
    saveTheme("dark");
  } else {
    body.dataset.theme = "light";
    saveTheme("light");
  }
});

convertUnitButton.addEventListener("click", (e) => {
  const numberInput = isNonZeroNumber(unitInput.value);
  const correctLength = isCorrectLength(unitInput.value);

  if (numberInput && correctLength) {
    conversionMeters(conversionObj, unitInput.value);
    conversionVolume(conversionObj, unitInput.value);
    conversionMass(conversionObj, unitInput.value);
    render(conversionObj, unitInput.value);
  } else {
    alert("Input value needs to greater than 0, between 1 - 999 and a number");
  }

  unitInput.value = "";
});

function isNonZeroNumber(input) {
  // if true input is a number
  if (!isNaN(input) && input > 0) {
    return true;
  } else {
    return false;
  }
}

function isCorrectLength(input) {
  if (input.length > 0 && input.length <= 3) {
    return true;
  } else {
    return false;
  }
}

function conversionMeters(obj, input) {
  // 1 meter = 3.281 feet
  obj.length.feet = (3.281 * input).toFixed(3);
  obj.length.meters = (input / 3.281).toFixed(3);
}

function conversionVolume(obj, input) {
  // 1 liter = 0.264 gallon
  obj.volume.liters = (input / 0.264).toFixed(3);
  obj.volume.gallons = (input * 0.264).toFixed(3);
}

function conversionMass(obj, input) {
  // 1 kilogram = 2.204 pound
  obj.mass.pounds = (input * 2.204).toFixed(3);
  obj.mass.kilos = (input / 2.204).toFixed(3);
}

function render(obj, input) {
  conversionLengthTextSpans[0].textContent = `${input} meter = ${obj.length.feet} feet`;
  conversionLengthTextSpans[1].textContent = `${input} feet = ${obj.length.meters} meters`;

  conversionVolumeTextSpans[0].textContent = `${input} liters = ${obj.volume.gallons} gallons`;
  conversionVolumeTextSpans[1].textContent = `${input} gallons = ${obj.volume.liters} liters`;

  conversionMassTextSpans[0].textContent = `${input} kilos = ${obj.mass.pounds} pounds`;
  conversionMassTextSpans[1].textContent = `${input} pounds = ${obj.mass.kilos} kilos`;
}

function saveTheme(value) {
  localStorage.setItem("theme", value);
}

function setTheme() {
  const theme = localStorage.getItem("theme");
  if (theme) {
    body.dataset.theme = theme;
  }
}
setTheme();
