# Web Project Application

## Overview
This project is a web application that consists of a backend built with Node.js and Express, a frontend using HTML, CSS, and JavaScript, and a PostgreSQL database. The entire application is containerized using Docker for easy deployment and management.

## Project Structure
```
web-project-app
├── backend
│   ├── src
│   │   ├── server.js
│   │   └── db
│   │       └── index.js
│   ├── package.json
│   └── Dockerfile
├── frontend
│   ├── public
│   │   ├── index.html
│   │   ├── styles.css
│   │   └── app.js
│   └── Dockerfile
├── db
│   └── init.sql
├── docker-compose.yml
└── README.md
```

## Technologies Used
- **Backend**: Node.js, Express, PostgreSQL
- **Frontend**: HTML, CSS, JavaScript
- **Database**: PostgreSQL
- **Containerization**: Docker

## Setup Instructions

### Prerequisites
- Docker
- Docker Compose

### Running the Application
1. Clone the repository:
   ```
   git clone <repository-url>
   cd web-project-app
   ```

2. Build and run the application using Docker Compose:
   ```
   docker-compose up --build
   ```

3. Access the application:
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:5000/api`

### Database Initialization
The PostgreSQL database will be initialized with the SQL commands defined in `db/init.sql` when the containers are started.

## Usage
- The backend API can be accessed at the specified endpoint, and it provides various routes for interacting with the database.
- The frontend application allows users to interact with the backend through a user-friendly interface.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.