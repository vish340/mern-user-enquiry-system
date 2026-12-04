🚀 MERN Stack User Enquiry Management System
📌 Overview
A full-stack web application designed to manage user enquiries efficiently using the MERN stack. The application provides a responsive user interface and REST APIs for creating, viewing, updating and deleting enquiry records.
✨ Features
Create and save user enquiries
Display records dynamically from MongoDB
Edit and update existing enquiries
Delete enquiries
Automatic table refresh
Form validation and state management
Responsive user interface
REST API integration
🛠️ Technology Stack
Frontend
React.js
Tailwind CSS
Flowbite React
Axios
SweetAlert2
Vite
Backend
Node.js
Express.js
REST APIs
MVC Architecture
Database
MongoDB
Mongoose
Development Tools
Visual Studio Code
MongoDB Compass
Thunder Client
Git and GitHub
🏗️ System Architecture
React Frontend → Axios → Express REST API → Controller → Mongoose → MongoDB
📂 Project Structure
mern-user-enquiry-system/
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
├── server/
│   ├── App/
│   │   ├── controllers/
│   │   ├── models/
│   │   └── routes/
│   ├── index.js
│   └── package.json
└── .gitignore
⚙️ Installation and Setup
Clone the repository
git clone https://github.com/vish340/mern-user-enquiry-system.git
cd mern-user-enquiry-system
Backend Setup
cd server
npm install
Create a .env file inside the server folder:
PORT=8000
DBURL=mongodb://127.0.0.1:27017/userEnquiry
Ensure MongoDB is running and start the backend:
node index.js
Frontend Setup
Open another terminal from the project root:
cd client
npm install
npm run dev
Open http://localhost:5173 in your browser.
🔗 API Endpoints
MethodEndpointDescriptionPOST/api/website/enquiry/insertCreate enquiryGET/api/website/enquiry/listView enquiriesPUT/api/website/enquiry/update/:idUpdate enquiryDELETE/api/website/enquiry/delete/:idDelete enquiry
📚 Learning Outcomes
Full-stack MERN development
React Hooks and state management
RESTful API development
MongoDB CRUD operations
MVC architecture
Frontend and backend integration
Git version control
🔮 Future Enhancements
JWT authentication
Admin dashboard
Search and filtering
Pagination
Cloud deployment
👨‍💻 Developer
GitHub: https://github.com/vish340
