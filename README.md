<p align="center">
  <h1 align="center">Express Custom Middleware</h1>
</p>

<p align="center">
  A simple Node.js project demonstrating how to create and use custom middleware in Express.js.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Backend-green?style=for-the-badge&logo=node.js" />
  <img src="https://img.shields.io/badge/Express.js-Framework-black?style=for-the-badge&logo=express" />
  <img src="https://img.shields.io/badge/JavaScript-Language-yellow?style=for-the-badge&logo=javascript" />
  <img src="https://img.shields.io/badge/Status-Learning-blue?style=for-the-badge" />
</p>

---

## 📌 Project Overview

This project demonstrates how to create a **custom middleware function** in Express.js.

The middleware adds a new property to the request object:

```
req.user = "Guest"
```

When a user visits the `/welcome` route, the middleware runs first and the server responds with:

```
<h1>Welcome, Guest!</h1>
```

---

## ✨ Features

* Create custom middleware in Express.js
* Modify the `req` object using middleware
* Route-level middleware usage
* Simple Express server setup
* Beginner-friendly Node.js example

---

## 🛠 Tech Stack

* Node.js
* Express.js
* JavaScript

---

## 📁 Project Structure

```
express-custom-middleware
│
├── node_modules
├── package.json
├── app.js
└── README.md
```

---

## ⚙️ Installation

Clone the repository:

```
git clone https://github.com/yourusername/express-custom-middleware.git
```

Navigate to the project folder:

```
cd express-custom-middleware
```

Install dependencies:

```
npm install
```

---

## ▶️ Run the Server

Start the server using:

```
npm start
```

or

```
node app.js
```

Server will start at:

```
http://localhost:3000
```

---

## 🌐 API Route

### GET `/welcome`

This route uses the custom middleware.

Middleware adds:

```
req.user = "Guest"
```

Response:

```
<h1>Welcome, Guest!</h1>
```

Open in browser:

```
http://localhost:3000/welcome
```

---

## 📸 Example Output

```
Welcome, Guest!
```

Displayed as an **H1 heading in the browser**.

---

## 🚀 Future Improvements

* Add multiple middleware examples
* Add authentication middleware
* Add error-handling middleware
* Convert project to MVC structure

---

## 👨‍💻 Author

**Yashav Shukla**

* GitHub: https://github.com/yashavshukla
* LinkedIn: https://linkedin.com/in/yashavshukla

---

⭐ If you found this project helpful, consider giving it a star on GitHub!
