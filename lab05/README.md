# 953261 Lab 5 — Kad Café Website (EJS)

| | |
|---|---|
| **Name** | Narinnart Manapanya |
| **Nickname** | Itim |
| **Student ID** | _692115025_ |
| **Section** | 701 |

## How to run

```bash
cd lab05
npm install      # once, after git clone: downloads Express and EJS into node_modules
npm test         # Tasks 1–6
npm start        # http://localhost:3000   (stop with Ctrl + C)
```

## My pages

| Address | Template | Data it gets |
|---|---|---|
| `/` | `home.ejs` | `title`, `shop` |
| `/menu` | `menu.ejs` | `title`, `items` |
| `/menu/:id` | `item.ejs` | `title`, `item` |
| `/about` | `about.ejs` | `title`, `shop` |
| any other address or unknown id | `404.ejs` | `title` |


## Screenshot

_Take a screenshot of your /menu page: save it as `screenshot.png` in lab05 and it shows here._

![My Kad Café menu page](screenshot.png)

## What I learned today

_Write 2–3 sentences in your own words: what is the difference between `<% %>`, `<%= %>` and `<%- %>`? Why do we use partials?_

EJS builds the HTML on the server with res.render().
<% %> runs code, <%= %> shows a value safely, and <%- %> is for include.
Partials let us write the header and footer once and use them on every page.
A missing item returns a 404 page.

## AI-use statement

_Did you use an AI tool in this lab? If yes, which one and for what. If no, write "No AI tools used."_

I used Claude to explain EJS and error messages. It gave me code and terminal commands for Tasks 1–5. For Task 6 it gave me hints and checked my work.