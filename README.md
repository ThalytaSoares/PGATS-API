# Express REST API

This project is a REST API built with Express.js that allows user login, registration, user queries, and value transfers. It includes specific rules for login and transfers, and is structured to separate concerns into controllers, services, and models.

## Project Structure

```
express-rest-api
├── src
│   ├── app.js
│   ├── server.js
│   ├── controllers
│   │   ├── authController.js
│   │   ├── userController.js
│   │   └── transferController.js
│   ├── services
│   │   ├── authService.js
│   │   ├── userService.js
│   │   └── transferService.js
│   ├── models
│   │   ├── userModel.js
│   │   └── transferModel.js
│   └── routes
│       ├── authRoutes.js
│       ├── userRoutes.js
│       └── transferRoutes.js
├── swagger
│   └── swagger.yaml
├── package.json
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd express-rest-api
   ```

2. Install dependencies:
   ```
   npm install
   ```

## Running the Application

1. Start the server:
   ```
   npm start
   ```

2. The API will be available at `http://localhost:3000`.

## API Endpoints

### Authentication

- **POST /api/auth/register**: Register a new user.
- **POST /api/auth/login**: Log in an existing user.

### User Management

- **GET /api/users/:id**: Retrieve user information by ID.
- **GET /api/users**: Retrieve a list of all users.

### Value Transfers

- **POST /api/transfers**: Transfer value between users.

## Swagger Documentation

API documentation is available at `http://localhost:3000/api-docs`. This documentation is generated using Swagger and provides detailed information about the API endpoints, request parameters, and response formats.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.

## License

This project is licensed under the MIT License.