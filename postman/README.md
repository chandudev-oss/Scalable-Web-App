# Postman Collection

## TaskFlow API Collection

This folder contains the Postman collection for testing the TaskFlow API.

### Setup Instructions

1. **Import the Collection**
   - Open Postman
   - Click "Import" → Select `Scalable-Web-App-API.postman_collection.json`
   - The collection will be imported with all endpoints

2. **Configure Environment Variables**
   - In Postman, set the following variables in your environment:
     - `base_url`: `http://localhost:5000` (or your server URL)
     - `token`: Your JWT token (obtained after login)

3. **Available Endpoints**

   **Auth**
   - `POST /api/auth/register` - Register new user
   - `POST /api/auth/login` - Login user

   **User**
   - `GET /api/user/profile` - Get authenticated user profile

   **Tasks**
   - `GET /api/tasks` - Get all user tasks
   - `POST /api/tasks` - Create new task
   - `PUT /api/tasks/:id` - Update task
   - `DELETE /api/tasks/:id` - Delete task

### Usage Flow

1. Start by calling the **Login** endpoint to get a token
2. Copy the returned token and paste it in the `token` variable
3. Use the token in subsequent requests (automatically added to headers)
4. Test all Task endpoints with the authenticated token

### Notes

- All protected endpoints require the `Authorization: Bearer {{token}}` header
- Replace `:id` with actual task ID when updating or deleting
- Ensure the backend server is running on `http://localhost:5000`
