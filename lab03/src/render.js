// 953261 Lab 3 — turning data into HTML.
// Every function here takes data and RETURNS a string. No fetch, no document: that is main.js's job.

// Given: makes text safe to put inside HTML ("<" becomes "&lt;"). More on why in Week 11.
export function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// Task 5 — one menu item as a card. Use destructuring, a template literal and escapeHtml(name).
//   <li class="card" data-id="D01"><h3>Thai Iced Tea</h3><p>45 THB</p></li>
//   sold out: class "card sold-out" and the text "50 THB · sold out"
export  function menuCard(item) {
  // TODO Task 5
  const { id, name, price, available } = item; //ใช้ destructuring เพื่อดึงค่าจาก item
  const soldOut = !available;
  return `<li class="card${soldOut ? " sold-out" : ""}" data-id="${id}">
    <h3>${escapeHtml(name)}</h3>
    <p>${price} THB${soldOut ? " · sold out" : ""}</p>
  </li>`;

}

// Task 6 — all cards as ONE string. An empty array gives <li class="empty">No items found</li>
//   Hint: map, then join. Which separator?
export function menuList(items) {
  // TODO Task 6
  const cards = items.map((item) => menuCard(item)); //ใช้ map เพื่อสร้าง array ของการ์ดเมนู
  if (cards.length === 0) { //ตรวจสอบว่ามีการ์ดเมนูหรือไม่
    return '<li class="empty">No items found</li>'; //ถ้าไม่มีการ์ดเมนูให้ return ข้อความ "No items found"
  }
  return cards.join(""); //ใช้ join เพื่อรวมการ์ดเมนูทั้งหมดเป็น string เดียว
}

// Task 7 — "all" returns the whole menu; "drink", "food" or "dessert" returns only that category.
export function filterMenu(menu, category) {
  // TODO Task 7
  if (category === "all") { //ตรวจสอบว่าหมวดหมู่เป็น "all" หรือไม่
    return menu; //ถ้าเป็น "all" ให้ return เมนูทั้งหมด
  }
  return menu.filter((item) => item.category === category); //ใช้ filter เพื่อกรองเมนูตามหมวดหมู่ที่กำหนด
}
