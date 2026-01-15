# Team Directory (React + ColdFusion API)

A simple **Team Directory web application** built using **React (Vite)** for the frontend and **ColdFusion (Lucee)** for the backend API.  
Users can search employees by first or last name and view their roles in a clean, responsive UI.

---

## 🚀 Features

- 🔍 Search employees by **first name or last name**
- 📋 Display employee **name and role**
- 🌐 Backend API built with **ColdFusion (Lucee)**
- ⚡ Fast frontend using **React + Vite**
- 🎨 Clean and simple UI using CSS

---

## 🛠️ Tech Stack

### Frontend
- React (Vite)
- JavaScript (ES6)
- CSS

### Backend
- ColdFusion (Lucee Server)
- Apache Tomcat
- Java JDK 17

---

team-driectory/src/App.jsx
team-driectory/src/App.css
team-driectory/src/main.jsx
team-driectory/public/index.html
team-driectory/public/package.json
team-driectory/public/README.md

http://localhost:8888/lucee/admin/index.cfm](http://localhost:8888/api/Employee.cfc?method=getEmployees&returnformat=json)


### Sample API Response
```json
[
  {
    "ID": 1,
    "FIRSTNAME": "John",
    "LASTNAME": "Doe",
    "ROLE": "Developer"
  },
  {
    "ID": 2,
    "FIRSTNAME": "Jane",
    "LASTNAME": "Smith",
    "ROLE": "Designer"
  }
]


▶️ How to Run the Project
1️⃣ Start ColdFusion (Lucee)

Make sure Lucee Server is running
Confirm this URL works in browser:

http://localhost:8888/lucee/admin

2️⃣ Start React App
npm install
npm run dev



UI Preview:
----------------------------------------
|           Team Directory             |
|--------------------------------------|
| [Search by first or last name...]    |
|--------------------------------------|

John Doe - Developer
Jane Smith - Designer
Mike Brown - Manager




❗ Troubleshooting

Make sure Lucee server is running

Check CORS if API does not load

Verify API URL in App.jsx

Confirm Java version is JDK 17




👤 Author

Naeem Mehboob

BS Computer Science

Frontend Developer (React, JavaScript)

WordPress & SEO Experience

## 📂 Project Structure

