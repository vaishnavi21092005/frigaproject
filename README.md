1. Project Description

JobTrack is a web-based job tracking and placement preparation application developed using the MERN Stack. It helps students manage job applications, track application progress and organize their placement activities in one platform.

The main objective of JobTrack is to simplify the job application process and help students manage their career opportunities efficiently.

2. Features and Functionality

User Registration and Login

Secure User Authentication

Interactive Dashboard

Add New Job Applications

Update and Delete Job Records

Track Job Application Status

Manage Job Application Details

User-Friendly Interface

Responsive Web Design

Note: Include only the features actually implemented in your application.

3. Technologies Used

Frontend

React.js

HTML5

CSS3

JavaScript

Vite

Backend

Node.js

Express.js

Database

MongoDB

Mongoose

Development Tools

Visual Studio Code

Code0 VS Code Extension

Git and GitHub

Postman

4. Application Architecture

JobTrack follows the MERN Stack architecture.

Frontend – React.js

Provides the user interface.

Displays dashboard and job application details.

Communicates with backend APIs.

Backend – Node.js and Express.js

Handles business logic.

Provides REST APIs.

Manages user authentication and application requests.

Database – MongoDB

Stores user information.

Stores job application records.

Manages application-related data.

Architecture Flow

User → React.js Frontend → Express.js REST API → Node.js Backend → MongoDB Database

5. Installation and Setup

Prerequisites

Install the following software:

Node.js

npm

MongoDB

Visual Studio Code

Git

Step 1: Clone the Repository

git clone https://github.com/YOUR_USERNAME/JobTrack-MERN.git

Step 2: Navigate to Project Directory

cd JobTrack-MERN

Step 3: Backend Setup

cd backend
npm install

Create a .env file inside the backend folder.

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

Step 4: Start Backend Server

npm run dev

Step 5: Frontend Setup

Open another terminal:

cd frontend
npm install

Start the frontend:

npm run dev
