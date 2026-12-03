// 953261 Lab 3 — talking to the API with fetch, async and await.
// These functions run in the browser (public/main.js imports them) AND in Node (npm test).
// base is "" in the browser (same server), and "http://localhost:<port>" in the tests.
// Rule: use await, not .then().

// Task 1 — fetch a URL and return the parsed JSON.
//   If the server answers with an error status (404, 500…), throw new Error(`HTTP ${status}`).
//   Hint: two awaits. res.ok is false for 404 and 500.
export async function getJSON(url) {
  // TODO Task 1
  const response = await fetch(url);//await fetch(url) เพื่อรอให้ Promise resolve ก่อนถึงจะได้ค่า response
  if (!response.ok) { //ตรวจสอบว่า response.ok เป็น false หรือไม่ 
    throw new Error(`HTTP ${response.status}`);//ถ้าเป็นเท็จจะขึ้น error ("HTTP 404")
  }
  return JSON.parse(await response.text()); // await response.json() ก็ได้ แต่ใช้ await response.text() แล้วแปลงเป็น JSON เองก็ได้
}

// Task 2 — all menu items: GET /api/menu
//   Hint: one line that uses getJSON and a template literal: `${base}/api/menu`
export async function getMenu(base = "") {
  // TODO Task 2
  return getJSON(`${base}/api/menu`);//ใช้ getJSON เพื่อดึงข้อมูลจาก  `${base}/api/menu` 
  
}

// Task 3 — one item: GET /api/menu/<id>   (an unknown id throws "HTTP 404")
export async function getItem(id, base = "") {
  // TODO Task 3
  return getJSON(`${base}/api/menu/${id}`);//ใช้ getJSON เพื่อดึงข้อมูลจาก  `${base}/api/menu/${id}`
}

// Task 4 — the shop (GET /api/shop) AND the menu, fetched at the same time with Promise.all.
//   Returns { shop, menu }
export async function getPageData(base = "") {
  // TODO Task 4
  const [shop, menu] = await Promise.all([ //ใช้ Promise.all เพื่อรอให้ทั้งสองคำสั่ง 
    getJSON(`${base}/api/shop`),  // เรียก shop
    getMenu(base)  // เรียกเมนูเหมือนเดิม
  ]);
  return { shop, menu };
}

// Task 8 (Part D, solo) — current weather in Chiang Mai from the public Open-Meteo API.
//   Returns { temperature, humidity, time }   — look at the JSON in your browser first!
export const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=18.79&longitude=98.98" +
  "&current=temperature_2m,relative_humidity_2m&timezone=Asia%2FBangkok";

export async function getWeather() {
  // TODO Task 8
  const data = await getJSON(WEATHER_URL);//ใช้ getJSON เพื่อดึงข้อมูลจาก WEATHER_URL
  return {
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,//ดึงค่าความชื้นจาก data.current.relative_humidity_2m
    time: data.current.time,
  };
}

