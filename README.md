# SebaPoint

Local service provider finder. Search electricians, plumbers, tutors and more by category and area, then call or WhatsApp them directly.

## Folders

- `backend` - Django REST API (existing project + SebaPoint service app)
- `react-app` - React Native (Expo) mobile app

## Run backend

```bash
cd backend
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
```

Admin: http://127.0.0.1:8000/admin/

API base: http://127.0.0.1:8000/api/v1/

Copy `backend/.env` on your machine. Do not commit secrets.

## Run mobile app

```bash
cd react-app
npm install
npx expo start
```

Edit `react-app/src/config/api.js` if you test on a real phone. Set `LAN_IP` to your PC local IP.

## Auth

- Register: `POST /api/v1/auth/register/` (`full_name`, `email`, `password`)
- Login: `POST /api/v1/auth/login/` (`identifier`, `password`)
