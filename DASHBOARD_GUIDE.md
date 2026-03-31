# MCQ Users Admin Dashboard - User Guide

## Features Implemented

### 1. **Admin Login**
- Secure login with email and password
- Token-based authentication
- Auto-redirect to dashboard on successful login
- Error handling for failed login attempts

### 2. **User Data Display**
- Table view with all user information
- Columns: Name, Email, Phone, CA Level, Registration Date, Actions
- Clean and responsive design using Tailwind CSS

### 3. **Pagination**
- Support for 10, 20, 50, and 100 items per page
- Page navigation with Previous/Next buttons
- Direct page number selection
- Current page indicator

### 4. **Search & Filters**

#### Search by Phone Number
- Real-time search by phone number
- Endpoint: `GET /admin/mcq-users?phone=9876`

#### Phone Only Filter
- Checkbox to show only users with phone numbers
- Endpoint: `GET /admin/mcq-users?phoneOnly=true`

#### CA Level Filter
- Dropdown with options:
  - CA Foundation
  - CA Intermediate
  - CA Final
- Endpoint: `GET /admin/mcq-users?caLevel=CA%20Final`

#### Date Range Filter
- Filter users by registration date
- Date From and Date To fields
- Endpoint: `GET /admin/mcq-users?dateFrom=2025-01-01&dateTo=2025-12-31`

### 5. **Combined Filters**
All filters can be used together:
```
GET /admin/mcq-users?phoneOnly=true&phone=987&caLevel=CA%20Intermediate&dateFrom=2025-01-01&dateTo=2025-12-31&page=2&limit=20
```

### 6. **User Details Modal**
- Click "View Details" to see full user information
- Modal popup with all user data
- Displays additional fields if available (address, city, college, etc.)
- Close button to return to the table

### 7. **Route Protection**
- Dashboard is protected by authentication
- Auto-redirect to login if not authenticated
- Logout functionality to clear session

## Project Structure

```
src/
├── components/
│   ├── Dashboard.jsx          # Main dashboard with data fetching
│   ├── Login.jsx              # Login page
│   ├── UserTable.jsx          # User data table
│   ├── Pagination.jsx         # Pagination component
│   ├── Filters.jsx            # Filter controls
│   ├── UserDetailModal.jsx    # User details modal
│   └── ProtectedRoute.jsx     # Route protection wrapper
├── App.jsx                    # Main app with routing
└── main.jsx                   # Entry point
```

## Environment Setup

Make sure your `.env` file has the correct backend URL:
```
VITE_BACKEND_API=http://localhost:3000
```

## Running the Application

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Access the application at `http://localhost:5173`

## API Endpoints Used

### Login
```
POST /login
Body: { email, password }
Response: { token }
```

### Get Users
```
GET /admin/mcq-users
Query Parameters:
  - page: number (default: 1)
  - limit: number (10, 20, 50, 100)
  - phone: string (search by phone)
  - phoneOnly: boolean (only users with phone numbers)
  - caLevel: string (CA Foundation, CA Intermediate, CA Final)
  - dateFrom: string (YYYY-MM-DD)
  - dateTo: string (YYYY-MM-DD)

Headers:
  - Authorization: Bearer <token>
```

## Usage Flow

1. **Login**: Enter admin credentials on the login page
2. **View Dashboard**: See the list of MCQ users
3. **Apply Filters**: Use the filter section to narrow down results
4. **Change Pagination**: Select items per page (10/20/50/100)
5. **Navigate Pages**: Use page numbers or Previous/Next buttons
6. **View Details**: Click "View Details" to see full user information
7. **Logout**: Click logout button to end session

## Styling

The dashboard uses Tailwind CSS for all styling with a clean, modern design:
- Responsive layout
- Hover effects on interactive elements
- Professional color scheme
- Mobile-friendly design

## Authentication

- JWT token stored in localStorage
- Token sent with all API requests via Authorization header
- Auto-logout on 401 errors
- Protected routes redirect to login if not authenticated

## Notes

- The dashboard automatically refreshes data when filters or pagination changes
- All filters can be cleared at once using the "Clear Filters" button
- Page resets to 1 when changing filters or items per page
- Error handling for network failures and authentication issues
