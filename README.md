# Role-Based Management System — Frontend

React + Vite frontend for the role-based management system.

## Included pages

- Login
- Signup
- Dashboard
- All Members
- Attendance
- Admin-only Settings
- Access Denied (403)

## Role permissions

### Admin
- Dashboard
- Members: create, read, update, delete
- Attendance: create, read, update
- Settings

### Supervisor
- Dashboard
- Members: create, read, update
- Attendance: create, read, update
- No Settings
- No member deletion

### User
- Dashboard
- Members: read-only
- No Attendance management
- No Settings
- No member editing/deletion

## API

Set `VITE_API_URL` in `.env` or use the default:

```env
VITE_API_URL=http://localhost:5000/api
```

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The dashboard hero/profile image is extracted from the supplied SVG design and stored at `public/hero-illustration.png`.
