# Airbnb Clone

A full-stack Airbnb-inspired web application built using Node.js, Express.js, MongoDB, and Mongoose.  
This project allows users to create, manage, and explore property listings with secure authentication, authorization, image uploads, and responsive UI functionality.

The project was developed as a learning-focused implementation of a real-world rental platform architecture using modern backend technologies and MVC structure.

---

## Features

### Authentication & Authorization
- User registration and login
- Secure password hashing
- Session-based authentication
- Protected routes
- Authorization for listing ownership

### Property Listings
- Create new property listings
- Edit existing listings
- Delete listings
- View all listings
- View individual property details

### Image Upload
- Upload property images using Multer
- Store listing images efficiently


### Flash Messages & Error Handling
- Success and error flash messages
- Custom middleware
- Centralized error handling

### Database Integration
- MongoDB database
- Mongoose schema modeling
- Data validation

### MVC Architecture
- Clean folder structure
- Organized controllers, routes, and models

---

## Tech Stack

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Frontend
- EJS
- HTML
- CSS
- JavaScript
- Bootstrap

### Authentication
- Express Session

### File Upload
- Multer
---

## Project Structure

```bash
airbnb-clone/
│
├── controllers/
├── models/
├── routes/
├── views/
├── public/
├── middleware/
├── utils/
├── init/
├── app.js
├── cloudConfig.js
├── schema.js
├── package.json
├── .env
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/yourusername/airbnb-clone.git](https://github.com/Bhavya0706/airbnb_clone.git
```

Move into the project directory:

```bash
cd airbnb-clone
```

Install dependencies:

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the root directory and add:

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=session_secret_key
```

Example:

```env
ATLASDB_URL=mongodb://127.0.0.1:27017/airbnb
SECRET=mysecretkey
```

---

## Run the Project

Start the server:

```bash
npm start
```

or

```bash
node app.js
```

Server will run on:

```bash
http://localhost:3000
```

---

## Functionalities Implemented

- CRUD operations for listings
- Authentication system
- Authorization middleware
- Listing ownership protection
- Server-side validation
- Image upload using Multer
- Session management
- Flash messaging
- Responsive UI

---

## Future Improvements

- Booking system
- Payment gateway integration
- Wishlist feature
- Search & filtering
- Maps integration
- Admin dashboard
- Deployment

---

## Learning Outcomes

This project helped in understanding:

- RESTful routing
- MVC architecture
- Authentication & authorization
- MongoDB relationships
- Middleware handling
- File uploading
- Session handling
- Backend validation
- Full-stack project structure

---

## Author

Bhavya Suthar

---

## License

This project is created for educational and learning purposes.

