# Comments App

A simple comments app that allows users to view, add, edit, and delete comments. 

## Tech Stack

- Backend: Django, Django REST Framework, PostgreSQL
- Frontend: React, Vite, Tailwind CSS, Axios

## Functionality

### Backend

Implement edit, add, and delete functionality to comments. Update the database accordingly when these APIs are called. (should be able to expand/scale later on and demo all functionality)

Requirements:
- Edit text of existing comments 
- Add a comment, with new text (from “Admin” user), with the current time
- Delete existing comments 
- List all comments

--- 

### Frontend

#### Step 1: Display Comments

Simple React.js page displaying these comments. (code quality/readability and design of the page) 

Requirements:
- Get the data from the backend
- Need to display the text, author, date, likes, and images for the comments 
- Clean design

#### Step 2: Edit, Add, and Delete Comments

Now add edit, add, and delete functionality to comments (pretend that the user is the admin and can change any of the comments). Use the APIs you just made in the backend. 

Requirements:
Edit text of existing comments 
Add a comment with new text (from “Admin” user), with the current time
Delete comments 

## Backend Setup

### 1. Create and activate a Python environment

```bash
conda create -n comment python=3.11 -y
conda activate comment
```

You can also use `venv` if you prefer.

### 2. Install backend dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 3. Create a PostgreSQL database

Create a local PostgreSQL database and user, then add a `.env` file inside [`backend`](./backend) with:

```env
DB_NAME=your_database_name
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_HOST=localhost
DB_PORT=5432
```

### 4. Run migrations

```bash
python manage.py migrate
```

### 5. Seed the database

```bash
python manage.py load_comments
```

This command loads comments from [`backend/comments.json`](./backend/comments.json) and resets the PostgreSQL ID sequence so new comments can be created safely after seeding.

### 6. Start the backend server

```bash
python manage.py runserver
```

The backend will run at `http://127.0.0.1:8000`.

## Frontend Setup

### 1. Install frontend dependencies

In a separate terminal:

```bash
cd frontend
npm install
```

### 2. Start the frontend

```bash
npm run dev
```

The frontend will run at `http://localhost:5173`.

## Future Improvements If Given More Time

- Improve the UI with a more polished layout, spacing, and responsive styling
- Add thumbs up/down functionality, including frontend state handling and backend updates so reaction counts persist in the database
- Add user authentication and associate comments with real users instead of a fixed Admin author
- Add unit and integration tests for backend APIs and frontend CRUD flows
- Improve validation and error handling for form submissions and failed network requests