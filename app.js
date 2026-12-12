const citySelect = document.getElementById("city");
const dateElement = document.getElementById("date");
const loadingElement = document.getElementById("loading");
const errorElement = document.getElementById("error");
const retryButton = document.getElementById("retry");
const timesList = document.getElementById("times");

const prayers = [
  { key: "Fajr", label: "الفجر" },
  { key: "Sunrise", label: "الشروق" },
  { key: "Dhuhr", label: "الظهر" },
  { key: "Asr", label: "العصر" },
  { key: "Maghrib", label: "المغرب" },
  { key: "Isha", label: "العشاء" }
];

function showState(state) {
  loadingElement.classList.add("hidden");
  errorElement.classList.add("hidden");
  timesList.classList.add("hidden");
  dateElement.classList.add("hidden");

  if (state === "loading") {
    loadingElement.classList.remove("hidden");
  } else if (state === "error") {
    errorElement.classList.remove("hidden");
  } else if (state === "success") {
    dateElement.classList.remove("hidden");
    timesList.classList.remove("hidden");
  }
}

function renderPrayerTimes(data) {
  const hijri = data.date.hijri;
  dateElement.textContent =
    hijri.weekday.ar + " " + hijri.day + " " + hijri.month.ar + " " + hijri.year + " هـ";

  timesList.textContent = "";

  prayers.forEach(function (prayer) {
    const row = document.createElement("li");
    row.classList.add("prayer-row");

    const nameSpan = document.createElement("span");
    nameSpan.classList.add("prayer-name");
    nameSpan.textContent = prayer.label;

    const rawTime = data.timings[prayer.key];
    const cleanTime = rawTime.split(" ")[0];

    const timeSpan = document.createElement("span");
    timeSpan.classList.add("prayer-time");
    timeSpan.textContent = cleanTime;

    row.appendChild(nameSpan);
    row.appendChild(timeSpan);
    timesList.appendChild(row);
  });
}

async function loadPrayerTimes(city) {
  showState("loading");

  const url =
    "https://api.aladhan.com/v1/timingsByCity?city=" +
    encodeURIComponent(city) +
    "&country=" +
    encodeURIComponent("Egypt") +
    "&method=5";

  try {
    const response = await fetch(url);
    if (!response.ok) {
      showState("error");
      return;
    }

    const result = await response.json();
    if (result.code !== 200) {
      showState("error");
      return;
    }

    renderPrayerTimes(result.data);
    showState("success");
  } catch (error) {
    showState("error");
  }
}

citySelect.addEventListener("change", function () {
  loadPrayerTimes(citySelect.value);
});

retryButton.addEventListener("click", function () {
  loadPrayerTimes(citySelect.value);
});

loadPrayerTimes(citySelect.value);
