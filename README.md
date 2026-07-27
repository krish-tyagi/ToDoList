# 📝 To-Do List Application

A simple and responsive **To-Do List** web application built using **Node.js**, **Express.js**, **MongoDB**, and **EJS**. The application helps users manage their daily tasks by providing complete **CRUD (Create, Read, Update, Delete)** functionality.

## 🚀 Features

* ➕ Add new tasks with a title and description.
* 📋 View all saved tasks.
* ✏️ Update existing task titles and descriptions.
* 🗑️ Delete tasks when they are no longer needed.
* 💾 Store task data securely in MongoDB.
* 🎨 Server-side rendered user interface using EJS.

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB
* **Template Engine:** EJS
* **Frontend:** HTML, CSS

## 📌 CRUD Operations

* **Create:** Add a new task.
* **Read:** Display all existing tasks.
* **Update:** Edit the title and description of a task.
* **Delete:** Remove a task from the database.

This project was built to practice backend development concepts, including routing, middleware, template rendering with EJS, MongoDB integration, and implementing CRUD operations using Express.js.

## 🚀 Run the Project Locally

### 1. Clone the Repository

```bash
git clone https://github.com/krish-tyagi/ToDoList.git
cd ToDoList
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create an Environment File

Create a `.env` file in the project root and add:

```env
MONGODB_URI=your_mongodb_connection_string
```


### 4. Start the Server

```bash
npm start
```

or, if you're using Nodemon:

```bash
npm run dev
```

### 5. Open in Browser

Visit:

```
http://localhost:3000
```

Your To-Do List application should now be running locally.
