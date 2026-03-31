# User Management API

## 📌 Description
A backend API built using Node.js, Express, and MongoDB to manage user data with CRUD operations. It also logs each request into a file.

## 🚀 Features
- Create user
- Get all users
- Get user by ID
- Update user
- Delete user
- Request logging using fs module

## 🛠️ Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose

## ▶️ How to Run

1. Clone the repository  
git clone <your-repo-link>

2. Go to project folder  
cd project-name

3. Install dependencies  
npm install

4. Make sure MongoDB is running  

5. Start the server  
node index.js

6. Open in browser  
http://localhost:8000

---

## 📡 API Endpoints

### Get all users  
GET /api/users  

### Get user by ID  
GET /api/users/:id  

### Create user  
POST /api/users  

Body:
{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "gender": "male",
  "jobTitle": "Developer"
}

### Update user  
PATCH /api/users/:id  

### Delete user  
DELETE /api/users/:id  

---

## 📁 Project Structure
- index.js (main server file)
- log.txt (stores request logs)

## 👩‍💻 Author
Kirti Verma