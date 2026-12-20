# 953261 Lab 4 — Kad Café Server (Node.js + Express 5)

| | |
|---|---|
| **Name** | Narinnart Manapanya |
| **Nickname** | I-tim |
| **Student ID** | 692115025 |
| **Section** | 701 |

## How to run

```bash
cd lab04
npm install      # once, after git clone: downloads Express into node_modules
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # http://localhost:3000   (stop with Ctrl + C)
```

## My API

| Request | Answer |
|---|---|
| `GET /api/shop` | 200, the shop |
| `GET /api/menu` | 200, all 9 items |
| `GET /api/menu?category=drink` | 200, only items in that category |
| `GET /api/menu/:id` | 200, one item · unknown id: 404 { error } |
| `POST /api/orders` | 201, the new order · bad itemId or qty: 400 { error } |
| `GET /api/orders` | 200, array of all orders |
| `DELETE /api/orders/:id` | 204, no body · unknown id: 404 { error } |
| any other `/api/...` | 404 { error: "No route ..." } |
| _add one row for each of your routes_ | |

## Screenshot

_Order two items on your page and take a screenshot: save it as `screenshot.png` in lab04 and it shows here._

![My Kad Café order page](screenshot.png)

## What I learned today

_Write 2–3 sentences in your own words: what is the difference between 400 and 404? Why are your orders gone after a restart?_

400 means the client sent a bad request. 
404 means the server cannot find what was asked for.
Orders are lost after a restart because they are only kept in a variable in memory.


## AI-use statement

_Did you use an AI tool in this lab? If yes, which one and for what. If no, write "No AI tools used."_

I used Claude to help with error messages, and gave example code for the
route tasks. 