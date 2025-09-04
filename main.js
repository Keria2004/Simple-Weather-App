const api = {
  key: "fcc8de7015bbb202209bbf0261babf4c",
  base: "https://api.openweathermap.org/data/2.5/",
};

// Danh sách một số thành phố phổ biến ở Việt Nam
const cities = [
  "Hanoi",
  "Ho Chi Minh",
  "Da Nang",
  "Hai Phong",
  "Can Tho",
  "Hue",
  "Nha Trang",
  "Vung Tau",
  "Quy Nhon",
  "Da Lat",
  "Bien Hoa",
  "Hai Duong",
  "Nam Dinh",
  "Thanh Hoa",
  "Thai Nguyen",
];

const searchbox = document.querySelector("#city-input");
const searchBtn = document.querySelector("#search-btn");
const suggestions = document.querySelector(".suggestions");

searchbox.addEventListener("input", showSuggestions);
searchbox.addEventListener("keypress", setQuery);
searchBtn.addEventListener("click", () => {
  getResults(searchbox.value);
  suggestions.style.display = "none";
});

function setQuery(evt) {
  if (evt.keyCode === 13) {
    getResults(searchbox.value);
    suggestions.style.display = "none";
  }
}

function showSuggestions() {
  const input = searchbox.value.toLowerCase();
  suggestions.innerHTML = "";
  if (!input) {
    suggestions.style.display = "none";
    return;
  }

  let matches = cities.filter((city) => city.toLowerCase().includes(input));
  if (matches.length > 0) {
    matches.forEach((city) => {
      const div = document.createElement("div");
      div.classList.add("suggestion-item");
      div.textContent = city;
      div.onclick = () => {
        searchbox.value = city;
        suggestions.style.display = "none";
        getResults(city);
      };
      suggestions.appendChild(div);
    });
    suggestions.style.display = "block";
  } else {
    suggestions.style.display = "none";
  }
}

function getResults(query) {
  if (!query) return;
  fetch(
    `${api.base}weather?q=${query},VN&units=metric&APPID=${api.key}&lang=vi`
  )
    .then((res) => res.json())
    .then(displayResults)
    .catch((err) => console.error(err));
}

function displayResults(weather) {
  if (weather.cod !== 200) {
    alert("Không tìm thấy thành phố!");
    return;
  }

  document.querySelector(
    ".city"
  ).innerText = `${weather.name}, ${weather.sys.country}`;
  document.querySelector(".date").innerText = dateBuilder(new Date());

  document.querySelector(".temp").innerHTML = `${Math.round(
    weather.main.temp
  )}°C`;
  document.querySelector(".weather").innerText = weather.weather[0].description;

  const iconCode = weather.weather[0].icon;
  const iconEl = document.querySelector(".icon");
  iconEl.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  iconEl.style.display = "block";

  document.querySelector(
    ".humidity"
  ).innerText = `Độ ẩm: ${weather.main.humidity}%`;
  document.querySelector(".hi-low").innerText = `${Math.round(
    weather.main.temp_min
  )}°C / ${Math.round(weather.main.temp_max)}°C`;
}

function dateBuilder(d) {
  const days = [
    "Chủ Nhật",
    "Thứ Hai",
    "Thứ Ba",
    "Thứ Tư",
    "Thứ Năm",
    "Thứ Sáu",
    "Thứ Bảy",
  ];
  const months = [
    "Tháng 1",
    "Tháng 2",
    "Tháng 3",
    "Tháng 4",
    "Tháng 5",
    "Tháng 6",
    "Tháng 7",
    "Tháng 8",
    "Tháng 9",
    "Tháng 10",
    "Tháng 11",
    "Tháng 12",
  ];

  return `${days[d.getDay()]}, ${d.getDate()} ${
    months[d.getMonth()]
  } ${d.getFullYear()}`;
}
