# First Page 📚
### A little something for every reader.

**First Page** is a modern online bookstore concept designed for the South African market. It brings together fiction, non-fiction, academic books, children's literature and more in one digital shopping experience.

The project explores how an online bookstore can combine an enjoyable browsing experience with a clean, accessible and intuitive interface.

<<<<<<< HEAD
| Part | State |
|---|---|
| Storefront, 40 real books, BookTok section, catalogue, book details | Done |
| Cart (localStorage), checkout, delivery options, simulated payment, confirmation | Done |
| PostgreSQL schema | Tested on PostgreSQL 16 |
| Accounts, admin, Spring Boot API | Not started |

All listings are demonstration only: prices and stock are simulated and nothing is sold.

## Covers

Covers are not in the repository yet. Until you add them, each book shows a plain placeholder.
On a computer with internet access run `npm run covers`. It downloads genuine covers from
Open Library into `public/covers/`. Check the output for any `MISSING` lines, then commit the
images, so the live site never depends on Open Library. Covers belong to their publishers.

## Deploy to Cloudflare

Build command `npm run build`, output directory `dist`. `public/_headers` adds security headers
(including a CSP) and `index.html` handles refreshes on routes such as `/books/verity`:
Cloudflare Pages serves it for unknown paths automatically when there is no `404.html`.
For Workers static assets, set `not_found_handling` to `single-page-application`.
=======
## ✨ Project Overview
>>>>>>> ea36c35f2c3efd3f276ef46b654b1696ea53d21c

First Page aims to create a welcoming digital space where readers can discover books, explore different categories and experience the convenience of online shopping.

The visual direction takes inspiration from modern editorial design, using elegant typography, warm neutral colours and beautiful book imagery to create an inviting reading and shopping experience.

## 🛍️ Planned Features

- **Book Catalogue:** Browse a general bookstore collection, including fiction, non-fiction, academic books, children's books and more.
- **Book Discovery:** Explore books through categories and product listings.
- **Shopping Experience:** A simulated online shopping experience.
- **Delivery Options:** Select from different simulated delivery options.
- **Simulated Payments:** Experience a checkout process without processing real payments.
- **Responsive Design:** An interface designed to work across desktop, tablet and mobile devices.

## 🎨 Design Direction

First Page follows a modern editorial visual identity.

The design focuses on:

- Elegant and readable typography.
- Warm, neutral colour palettes.
- Beautiful book imagery.
- Clean layouts and intuitive navigation.
- A calm, welcoming atmosphere inspired by the experience of browsing a bookstore.

## 🛠️ Technologies

The technology stack and implementation details will be documented as development progresses.

## 🚧 Project Status

**In Development**

First Page is an ongoing project focused on building and refining a complete online bookstore experience.

## 🎯 Project Goals

Through this project, I aim to explore:

- Front-end web development.
- Building interactive user interfaces.
- E-commerce user experience and design.
- Shopping cart and checkout workflows.
- Responsive web design.
- Creating practical digital products around a defined concept.

## 👩🏽‍💻 Developer

**Zethu Sanelisiwe Msomi**

- GitHub: [ZethuMsomi](https://github.com/ZethuMsomi)
- LinkedIn: [Zethu Sanelisiwe Msomi](https://www.linkedin.com/in/zethu-sanelisiwe-msomi-740935163/)

---

*Every great reading journey starts with a first page.*
