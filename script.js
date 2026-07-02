const schools = [
  { area: "板橋區", name: "中正", lat: 25.0230, lng: 121.4560, address: "新北市板橋區中正國民中學" },
  { area: "板橋區", name: "江翠", lat: 25.0310, lng: 121.4720, address: "新北市板橋區江翠國民中學" },
  { area: "板橋區", name: "板橋", lat: 25.0095, lng: 121.4610, address: "新北市板橋區板橋國民中學" },
  { area: "板橋區", name: "新埔", lat: 25.0240, lng: 121.4680, address: "新北市板橋區新埔國民中學" },
  { area: "板橋區", name: "海山", lat: 25.0080, lng: 121.4580, address: "新北市板橋區海山高級中學" },

  { area: "三鶯區", name: "尖山", lat: 24.9440, lng: 121.3420, address: "新北市鶯歌區尖山國民中學" },
  { area: "三鶯區", name: "育林", lat: 24.9930, lng: 121.4240, address: "新北市樹林區育林國民中學" },
  { area: "三鶯區", name: "鳳鳴", lat: 24.9700, lng: 121.3350, address: "新北市鶯歌區鳳鳴國民中學" },

  { area: "雙和區", name: "永和", lat: 25.0080, lng: 121.5140, address: "新北市永和區永和國民中學" },
  { area: "雙和區", name: "漳和", lat: 24.9990, lng: 121.5010, address: "新北市中和區漳和國民中學" },

  { area: "文山區", name: "五峰", lat: 24.9650, lng: 121.5430, address: "新北市新店區五峰國民中學" },

  { area: "瑞芳區", name: "平溪", lat: 25.0250, lng: 121.7380, address: "新北市平溪區平溪國民中學" },
  { area: "瑞芳區", name: "欽賢", lat: 25.1070, lng: 121.8060, address: "新北市瑞芳區欽賢國民中學" },
  { area: "瑞芳區", name: "瑞芳", lat: 25.1080, lng: 121.8050, address: "新北市瑞芳區瑞芳國民中學" },

  { area: "淡水區", name: "正德", lat: 25.1750, lng: 121.4430, address: "新北市淡水區正德國民中學" },
  { area: "淡水區", name: "淡水", lat: 25.1740, lng: 121.4470, address: "新北市淡水區淡水國民中學" },

  { area: "新莊區", name: "林口", lat: 25.0780, lng: 121.3920, address: "新北市林口區林口國民中學" },
  { area: "新莊區", name: "南勢", lat: 25.0730, lng: 121.3630, address: "新北市林口區南勢國民中學" },
  { area: "新莊區", name: "崇林", lat: 25.0760, lng: 121.3790, address: "新北市林口區崇林國民中學" },
  { area: "新莊區", name: "新泰", lat: 25.0390, lng: 121.4450, address: "新北市新莊區新泰國民中學" },
  { area: "新莊區", name: "頭前", lat: 25.0550, lng: 121.4600, address: "新北市新莊區頭前國民中學" },

  { area: "三重區", name: "三和", lat: 25.0700, lng: 121.4900, address: "新北市三重區三和國民中學" },
  { area: "三重區", name: "明志", lat: 25.0630, lng: 121.4880, address: "新北市三重區明志國民中學" },
  { area: "三重區", name: "蘆洲", lat: 25.0870, lng: 121.4700, address: "新北市蘆洲區蘆洲國民中學" },
  { area: "三重區", name: "三民", lat: 25.0880, lng: 121.4750, address: "新北市蘆洲區三民高級中學" }
];

let preferences = JSON.parse(localStorage.getItem("v4-preferences")) || [];
let distances = JSON.parse(localStorage.getItem("v4-distances")) || {};
let statuses = JSON.parse(localStorage.getItem("v4-statuses")) || {};
let homeAddress = localStorage.getItem("v4-home-address") || "";

const schoolList = document.getElementById("school-list");
const preferenceList = document.getElementById("preference-list");
const searchInput = document.getElementById("searchInput");
const homeAddressInput = document.getElementById("homeAddress");
const statusText = document.getElementById("statusText");

homeAddressInput.value = homeAddress;

function getSchoolKey(school) {
  return `${school.area}-${school.name}`;
}

function isTaiwanCoord(coord) {
  return coord &&
    coord.lat >= 21.5 && coord.lat <= 25.5 &&
    coord.lon >= 119.0 && coord.lon <= 122.5;
}

function getDistanceText(school) {
  const distance = distances[getSchoolKey(school)];
  return distance ? `${distance.toFixed(1)} km` : "尚未計算";
}

function getStatusText(school) {
  return statuses[getSchoolKey(school)] || "待計算";
}

function renderSchools(list = schools) {
  schoolList.innerHTML = "";
  list.forEach((school) => {
    const realIndex = schools.indexOf(school);
    const status = getStatusText(school);
    const statusClass = status.includes("完成") ? "ok" : (status.includes("失敗") || status.includes("異常") ? "bad" : "");
    schoolList.innerHTML += `
      <tr>
        <td>${school.area}</td>
        <td>${school.name}</td>
        <td class="distance">${getDistanceText(school)}</td>
        <td class="${statusClass}">${status}</td>
        <td>
          <button onclick="addSchool(${realIndex})">加入</button>
          <button onclick="openMap(${realIndex})">導航</button>
        </td>
      </tr>
    `;
  });
}

function renderPreferences() {
  preferenceList.innerHTML = "";
  preferences.forEach((school, index) => {
    const schoolIndex = schools.findIndex(s => s.area === school.area && s.name === school.name);
    preferenceList.innerHTML += `
      <li>
        <strong>第 ${index + 1} 志願：</strong>${school.area}－${school.name}
        <br>
        <span class="distance">${getDistanceText(school)}</span>
        <div class="preference-actions">
          <button onclick="moveUp(${index})">上移</button>
          <button onclick="moveDown(${index})">下移</button>
          <button onclick="removeSchool(${index})">刪除</button>
          <button onclick="openMap(${schoolIndex})">導航</button>
        </div>
      </li>
    `;
  });
}

function addSchool(index) {
  const school = schools[index];
  if (preferences.some(item => item.area === school.area && item.name === school.name)) {
    alert("這所學校已經加入志願序了！");
    return;
  }
  preferences.push({ area: school.area, name: school.name, address: school.address });
  saveData();
  renderPreferences();
}

function moveUp(index) {
  if (index === 0) return;
  [preferences[index - 1], preferences[index]] = [preferences[index], preferences[index - 1]];
  saveData();
  renderPreferences();
}

function moveDown(index) {
  if (index === preferences.length - 1) return;
  [preferences[index + 1], preferences[index]] = [preferences[index], preferences[index + 1]];
  saveData();
  renderPreferences();
}

function removeSchool(index) {
  preferences.splice(index, 1);
  saveData();
  renderPreferences();
}

function clearPreferences() {
  if (!confirm("確定要清除全部志願序嗎？")) return;
  preferences = [];
  saveData();
  renderPreferences();
}

function saveData() {
  localStorage.setItem("v4-preferences", JSON.stringify(preferences));
  localStorage.setItem("v4-distances", JSON.stringify(distances));
  localStorage.setItem("v4-statuses", JSON.stringify(statuses));
  localStorage.setItem("v4-home-address", homeAddressInput.value.trim());
}

searchInput.addEventListener("input", function () {
  const keyword = searchInput.value.trim();
  const filtered = schools.filter(school =>
    school.area.includes(keyword) || school.name.includes(keyword)
  );
  renderSchools(filtered);
});

async function getHomeCoordinates(address) {
  const params = new URLSearchParams({
    format: "json",
    limit: "1",
    countrycodes: "tw",
    q: address
  });
  const url = `https://nominatim.openstreetmap.org/search?${params.toString()}`;
  const response = await fetch(url);
  const data = await response.json();
  if (!data || data.length === 0) return null;
  const coord = { lat: Number(data[0].lat), lon: Number(data[0].lon) };
  return isTaiwanCoord(coord) ? coord : null;
}

async function getDrivingDistanceKm(from, school) {
  const url = `https://router.project-osrm.org/route/v1/driving/${from.lon},${from.lat};${school.lng},${school.lat}?overview=false`;
  const response = await fetch(url);
  const data = await response.json();
  if (!data.routes || data.routes.length === 0) return null;
  return data.routes[0].distance / 1000;
}

function getStraightDistanceKm(from, school) {
  const R = 6371;
  const dLat = (school.lat - from.lat) * Math.PI / 180;
  const dLon = (school.lng - from.lon) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(from.lat * Math.PI / 180) *
    Math.cos(school.lat * Math.PI / 180) *
    Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function calculateAllDistances() {
  const address = homeAddressInput.value.trim();
  if (!address) {
    alert("請先輸入住家地址");
    return;
  }

  homeAddress = address;
  saveData();
  statusText.textContent = "正在定位住家地址...";

  const home = await getHomeCoordinates(address);
  if (!home) {
    statusText.textContent = "找不到住家地址，請輸入更完整的台灣地址。";
    alert("找不到住家地址，請輸入更完整的台灣地址。");
    return;
  }

  for (let i = 0; i < schools.length; i++) {
    const school = schools[i];
    const key = getSchoolKey(school);
    statusText.textContent = `計算中：${i + 1}/${schools.length} ${school.name}`;

    try {
      let distance = await getDrivingDistanceKm(home, school);
      if (!distance || distance > 150) {
        distance = getStraightDistanceKm(home, school) * 1.35;
        statuses[key] = "估算完成";
      } else {
        statuses[key] = "完成";
      }
      distances[key] = distance;
    } catch (error) {
      distances[key] = getStraightDistanceKm(home, school) * 1.35;
      statuses[key] = "估算完成";
      console.error(school.name, error);
    }

    saveData();
    renderSchools();
    renderPreferences();
    await sleep(300);
  }

  sortByDistance();
  renderPreferences();
  statusText.textContent = "距離計算完成。";
  alert("距離計算完成！");
}

function sortByDistance() {
  const sorted = [...schools].sort((a, b) => {
    const da = distances[getSchoolKey(a)] ?? Infinity;
    const db = distances[getSchoolKey(b)] ?? Infinity;
    return da - db;
  });
  renderSchools(sorted);
}

function clearDistanceCache() {
  if (!confirm("確定要清除距離並重新計算嗎？")) return;
  distances = {};
  statuses = {};
  localStorage.removeItem("v4-distances");
  localStorage.removeItem("v4-statuses");
  statusText.textContent = "距離已清除，可重新計算。";
  renderSchools();
  renderPreferences();
}

function openMap(index) {
  const school = schools[index];
  const origin = homeAddressInput.value.trim();
  let url;
  if (origin) {
    url = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${school.lat},${school.lng}&travelmode=driving`;
  } else {
    url = `https://www.google.com/maps/search/?api=1&query=${school.lat},${school.lng}`;
  }
  window.open(url, "_blank");
}

function exportCSV() {
  if (preferences.length === 0) {
    alert("目前沒有志願序可以匯出。");
    return;
  }

  let csv = "志願序,行政區,學校,開車距離,狀態\\n";
  preferences.forEach((school, index) => {
    csv += `${index + 1},${school.area},${school.name},${getDistanceText(school)},${getStatusText(school)}\\n`;
  });

  const blob = new Blob(["\\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "115新北國中志願序_V4.csv";
  a.click();
  URL.revokeObjectURL(url);
}

renderSchools();
renderPreferences();
