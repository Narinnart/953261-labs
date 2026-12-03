# 953261 Lab 3 — Kad Café Online Menu (fetch + DOM)

| | |
|---|---|
| **Name** | Narinnart Manapanya|
| **Nickname** | Itim|
| **Student ID** | 692115025|
| **Section** | 701 |

## How to run

```bash
cd lab03
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # Part D — open http://localhost:3000   (stop with Ctrl + C)
npm run slow     # the API waits 2 s → you should see "Loading menu…"
npm run broken   # the API returns 500 → you should see your error message
```

## Screenshot

_Add a screenshot of your page with the weather line: save it as `screenshot.png` in lab03 and it shows here._
![My Kad Café page](screenshot.png)

## What I learned today
the first waits for the server's answer (a Response), the second reads the body and parses the JSON. While waiting, the page shows "Loading menu…". If it fails, it shows a red message like "Sorry, the menu could not be loaded (HTTP 500)".

## AI-use statement
I used Claude to explain the lecture slides and error messages, and to check my code. I wrote Tasks 1–4, 6 and 7 myself. Claude suggested code for the warm-up bugs.`menuCard`, `getWeather` and `main.js`; I read each line and can explain it.