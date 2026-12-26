# Bus Booking Management System

Final project — Group SW33, Team 01

## Structure

| Folder / File | ប្រើធ្វើអ្វី |
|---|---|
| `client/` | UI ទាំងអស់ (React + Vite) |
| `client/src/pages/` | ទំព័រពេញ៖ `auth`, `booking`, `admin`, `staff` |
| `client/src/components/` | បំណែកប្រើឡើងវិញ (Navbar, SeatMap) |
| `client/src/api/` | កូដហៅ API |
| `server/` | API (Node.js + Express) |
| `server/src/server.js` | ចាប់ផ្តើម server |
| `server/src/app.js` | រៀបចំ Express និង routes |
| `server/src/config/db.js` | ភ្ជាប់ MySQL |
| `server/src/routes/` | URL របស់ API |
| `server/src/controllers/` | logic ការងារ |
| `server/src/middleware/` | ឆែក login និង role |
| `server/database/` | `schema.sql` |

លំដាប់ដំណើរការ៖ ទំព័រ → routes → controllers → database

ចំណាំ៖ folder ខ្លះជាផែនការ ហើយនឹងបន្ថែមពេលសរសេរកូដ។

## Setup

1. `git clone <URL>` រួច `git checkout dev`
2. បង្កើត database `bus_booking` ហើយ run `server/database/schema.sql`
3. Copy `server/.env.example` ទៅ `server/.env` ហើយបំពេញតម្លៃរបស់ខ្លួន
4. Run server៖

```bash
cd server
npm install
node src/server.js
```

5. Run client (terminal ថ្មី)៖

```bash
cd client
npm install
npm run dev
```

## API

| Method | URL | ប្រើធ្វើអ្វី |
|---|---|---|
| GET | `/api/health` | ឆែក server និង database |
| POST | `/api/auth/register` | ចុះឈ្មោះ |
| POST | `/api/auth/login` | ចូលប្រើ (ទទួល token) |

## Git

- កុំ push ផ្ទាល់ទៅ `main`
- បង្កើត branch ពី `dev`៖ `git checkout -b feature/ឈ្មោះមុខងារ`
- Push រួចបើក Pull Request ទៅ `dev`
- កុំ commit `.env` ឬ `node_modules/`

## Team

| សមាជិក | ការងារ |
|---|---|
| Phan Thearann (Core Owner) | Structure, Git, Database, Login/Role, Review |
| Kep Sophavisanna (Assistant) | ជួយ Core, បុគ្គលិក, ការកក់, Test, ឯកសារ |
| Vy Vannarong | ស្វែងរក, កក់, ទូទាត់, QR, Refund |
| Sim Soenghly, La Kimmeng | រថយន្ត, ផ្លូវ, កាលវិភាគ, Dashboard, Report |

## Note

`allowPublicKeyRetrieval: true` ក្នុង `db.js` ប្រើសម្រាប់ localhost ប៉ុណ្ណោះ។