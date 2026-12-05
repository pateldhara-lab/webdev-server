# webdev-server

Express + MongoDB (Mongoose) server for the Kambaz web development course (Assignment 6, branch `ch6`).

    npm install
    cp .env.example .env     # then edit DATABASE_CONNECTION_STRING if needed
    npm run seed             # fills empty collections from Kambaz/Database/*.json
    npm run dev              # http://localhost:4000
    npm start                # production start (used by Render)

Environment variables: DATABASE_CONNECTION_STRING, CLIENT_URL, SERVER_URL, SERVER_ENV, SESSION_SECRET.
Check http://localhost:4000/lab6/status to see whether Mongoose is connected.
