# map_app
An application that allows users to select locations on **Google Maps**, store locations in a database and view location history.

## Features

- Google Maps integration
- Click on map to select a location
- Reverse geocoding to fetch address
- Save locations to SQLite database
- View past locations in a sidebar
- Vuex state management
- Backend built with Express + SQLite
- Environment variable support for API key

## Tech Stack

### Frontend
- Vue 3  
- Vuex  
- Google Maps JavaScript API  
- @fawmi/vue-google-maps  

### Backend
- Node.js  
- Express  
- CORS
- SQLite3 

## Project Structure

```
map_app/
│
├── backend/
│   ├── server.js
│   ├── locations.db
│   ├── package.json
│
├── src/
│   ├── components/
│   │   └── MapComponent.vue
│   ├── store/
│   │   └── index.js
│   ├── App.vue
│   ├── main.js
│
├── .env
├── .gitignore
├── package.json
└── README.md
```
## Backend Setup

```bash
cd backend
npm install
node server.js
```

Backend runs at:

```
http://localhost:3000
```

### API Endpoints

| Method | Endpoint    | Description             |
|------|---------------|-------------------------|
| GET  | /locations    | Fetch all locations     |
| POST | /locations    | Save a new location     |
| DELETE | /locations  | Clear all locations     |

## Frontend Setup

```bash
npm install
npm install @fawmi/vue-google-maps
npm run serve
```

Frontend runs at:
```
http://localhost:8080
```
## Lints and fixes files
```
npm run lint
```
