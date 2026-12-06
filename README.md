# Campus Lost & Found

Spring Boot + MongoDB API and a React (Vite) frontend. No login, anyone can post and browse.

## Run locally

1. MongoDB: `docker run -d --name lf-mongo -p 27017:27017 mongo:7`
2. Backend: `cd backend && ./mvnw spring-boot:run` (http://localhost:8080)
3. Frontend: `cd frontend && npm install && npm run dev` (http://localhost:5173)

Copy `backend/.env.example` and `frontend/.env.example` to change defaults. Spring does not load `.env` files itself, so set those values as environment variables or in your IDE run config. Uploaded images are saved in `backend/uploads` and served from `/uploads/**`.
