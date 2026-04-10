# School Management API

A School Management API built using Node.js, Express.js, and MySQL. Provides endpoints to add schools and list schools sorted by geographical location proximity.

## Prerequisites

- Node.js installed on your machine
- MySQL Server running

## Setup Instructions

1. **Install Dependencies**
   Run the following command to install all necessary packages:
   ```bash
   npm install
   ```

2. **Database Configuration**
   - Execute the SQL script `database_setup.sql` in your MySQL server to create the database and table.
   - Update the `.env` file with your MySQL server credentials (username, password, etc.).

3. **Run the Server**
   Start the development server using:
   ```bash
   npm run dev
   ```
   The server will start on `http://localhost:3000`.

## API Endpoints

### 1. Add School
**Endpoint:** `/api/addSchool`  
**Method:** `POST`  
**Payload:**
```json
{
  "name": "Springfield Elementary",
  "address": "123 Evergreen Terrace, Springfield",
  "latitude": 39.7817,
  "longitude": -89.6501
}
```
**Functionality:** Validates input data and creates a new school entry in the database.

### 2. List Schools
**Endpoint:** `/api/listSchools`  
**Method:** `GET`  
**Parameters:** `latitude`, `longitude`  
**Example URL:** `/api/listSchools?latitude=39.7817&longitude=-89.6501`  
**Functionality:** Fetches all schools from the database and returns them sorted by proximity to the provided coordinates. Uses the Haversine formula for distance calculation.

## Testing
A Postman collection named `School_Management_API.postman_collection.json` is provided in the root directory. You can import this file into Postman to easily test the endpoints.

## Hosting
The project is structure to support hosting on any standard Node.js hosting provider (such as Heroku, Render, Vercel, or AWS). Ensure environment variables are populated correctly on the hosting platform.
