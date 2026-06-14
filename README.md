# Personal Blog

A server-rendered personal blog where you can write and publish articles. Built with Node.js and Express.

> 🔗 Project from [roadmap.sh](https://roadmap.sh/projects/personal-blog)

---

## Features

- **Guest Section** — anyone can read articles
- **Admin Section** — protected with Basic Authentication
- Create, edit, and delete articles
- Articles stored as JSON on the filesystem (no database needed)
- Server-rendered pages using EJS templating

---

## Pages

| Route | Access | Description |
|---|---|---|
| `GET /` | Public | Home — list of all articles |
| `GET /article/:id` | Public | Read a single article |
| `GET /admin` | Admin | Dashboard with edit/delete options |
| `GET /new` | Admin | Form to write a new article |
| `POST /new` | Admin | Save new article |
| `GET /edit/:id` | Admin | Form to edit an article |
| `POST /edit/:id` | Admin | Save edited article |
| `POST /delete/:id` | Admin | Delete an article |

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express 5
- **Templating:** EJS
- **Storage:** JSON file (filesystem)
- **Auth:** HTTP Basic Authentication

## Project Structure

```
personal-blog/
├── db/
│   └── data.json           ← articles storage
├── middleware/
│   └── authenticate.js     ← Basic Auth middleware
├── utils/
│   └── readData.js         ← read articles from JSON
├── views/
│   ├── home.ejs            ← guest: article list
│   ├── article.ejs         ← guest: single article
│   ├── admin.ejs           ← admin: dashboard
│   ├── new.ejs             ← admin: new article form
│   └── edit.ejs            ← admin: edit article form
├── public/
│   └── style.css           ← styles
├── app.js                  ← Express server & routes
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js v18+

### Installation

```bash
git clone https://github.com/OmarAlsheikh9/Personal-Blog---Web-App.git
cd Personal-Blog---Web-App
npm install
```

### Run

```bash
node app.js
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Admin Access

The admin section is protected with HTTP Basic Authentication.

- **Username:** `admin`
- **Password:** `admin123`

Visit [http://localhost:3000/admin](http://localhost:3000/admin) and enter the credentials when the browser prompts you.
