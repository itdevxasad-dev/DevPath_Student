# DevPath Backend API

Backend server for DevPath Students platform with MongoDB database.

## Setup

1. Install dependencies:
```bash
cd backend
npm install
```

2. Make sure MongoDB is running on your system

3. Start the server:
```bash
npm run dev
```

The server will run on `http://localhost:3001`

## API Endpoints

### User Registration
- **POST** `/api/users/register`
- Body: `{ firstName, lastName, email, phone, password, city, gender }`

### User Login
- **POST** `/api/users/login`
- Body: `{ phone, password }`

### Get All Users
- **GET** `/api/users`

### Get User by ID
- **GET** `/api/users/:id`

### Update User
- **PUT** `/api/users/:id`
- Body: `{ firstName, lastName, city, gender }`

### Delete User
- **DELETE** `/api/users/:id`

## Database

- Database Name: `devpath_students`
- Collection: `users`

## User Schema

```javascript
{
  firstName: String (required),
  lastName: String (required),
  email: String (required, unique),
  phone: String (required, unique),
  password: String (required, 6 characters),
  city: String,
  gender: String (Erkak/Ayol),
  createdAt: Date
}
```
