# Connexa Project

Connexa is a virtual environment designed for students to connect and communicate with each other. This project aims to facilitate study groups, notifications, and real-time communication among users.

## Project Structure

The project is organized into the following directories:

- **backend/**: Contains the server-side code.
  - **src/**: Source files for the backend application.
    - **controllers/**: Business logic for handling requests.
    - **models/**: Data structures and database interactions.
    - **routes/**: API endpoints and their handlers.
    - **services/**: Specific functionalities like notifications and user management.
  - **database.js**: Database connection and configuration.
  - **server.js**: Entry point for the backend application.

- **frontend/**: Contains the client-side code.
  - **css/**: Stylesheets for the frontend application.
  - **js/**: JavaScript files for client-side logic.
  - **index.html**: Main HTML file for the user interface.

- **database/**: Contains the SQLite database file.
  - **connexa.db**: Database file for storing application data.

- **package.json**: Configuration file for npm, including dependencies and scripts.

## Getting Started

To get started with the Connexa project, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd connexa-mvp
   ```

3. Install dependencies for both frontend and backend:
   ```
   npm install
   ```

4. Set up the database:
   - Ensure that the SQLite database file is created and configured properly.

5. Start the backend server:
   ```
   node backend/server.js
   ```

6. Open the frontend application:
   - Open `frontend/index.html` in your web browser.

## Contributing

Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.