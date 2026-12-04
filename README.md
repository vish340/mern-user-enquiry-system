# 🚀 MERN User Enquiry Management System

A full-stack web application for managing user enquiries
using MongoDB, Express.js, React.js and Node.js.

## 📌 Features

- Create new user enquiries
- View enquiries dynamically
- Edit and update existing records
- Delete enquiries with confirmation
- Automatic table refresh
- Form validation
- Responsive user interface
- SweetAlert2 notifications

## 📸 Project Screenshots

### Main Dashboard
![Dashboard](screenshots/dashboard.png)

### Create Enquiry
![Create Enquiry](screenshots/create-enquiry.png)

### Edit Enquiry
![Edit Enquiry](screenshots/edit-enquiry.png)

### Delete Enquiry
![Delete Enquiry](screenshots/delete-enquiry.png)


## 🛠️ Technology Stack

| Frontend | Backend | Database |
|----------|---------|----------|
| React.js | Node.js | MongoDB |
| Tailwind CSS | Express.js | Mongoose |
| Flowbite React | REST APIs | |
| Axios | MVC Architecture | |
| SweetAlert2 | | |

## 🏗️ System Architecture

```mermaid
flowchart LR
    A[React Frontend] --> B[Axios]
    B --> C[Express REST API]
    C --> D[Controller]
    D --> E[Mongoose]
    E --> F[(MongoDB)]
```

## 📂 Project Structure

```text
mern-user-enquiry-system/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── Enquiry.jsx
│   │   └── index.css
│   └── package.json
├── server/
│   ├── App/
│   │   ├── controllers/
│   │   ├── models/
│   │   └── routes/
│   ├── index.js
│   └── package.json
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/vish340/mern-user-enquiry-system.git
cd mern-user-enquiry-system
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=8000
DBURL=mongodb://127.0.0.1:27017/userEnquiry
```

Ensure MongoDB is running locally.

```bash
node index.js
```

### 3. Frontend Setup

Open another terminal from the project root.

```bash
cd client
npm install
npm run dev
```

Open: http://localhost:5173

## 🔗 REST API Endpoints

| Method | Endpoint | Operation |
|--------|----------|-----------|
| POST | /api/website/enquiry/insert | Create |
| GET | /api/website/enquiry/list | Read |
| PUT | /api/website/enquiry/update/:id | Update |
| DELETE | /api/website/enquiry/delete/:id | Delete |

## 📚 Learning Outcomes

- MERN Stack Development
- React Hooks and State Management
- REST API Development
- MongoDB CRUD Operations
- MVC Architecture
- Frontend and Backend Integration
- Git and GitHub Version Control

## 🔮 Future Enhancements

- JWT Authentication
- Admin Dashboard
- Search and Filtering
- Pagination
- Cloud Deployment

## 👨‍💻 Developer

GitHub: https://github.com/vish340
