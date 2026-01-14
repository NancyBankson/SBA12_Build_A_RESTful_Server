# SBA 12 Build a RESTful Server

## Overview

In this assignment we created a server using node.js and express.js and connected to an external API, https://www.omdbapi.com/.  Through route handling, the user is able to search the API with title and by Id.

## Features

Activity Tasks

Task 1: Get Your API Key

For this assessment, you will use the OMDb (Open Movie Database) API. It’s a free service that provides movie data.

    1. Visit http://www.omdbapi.com/apikey.aspx .
    2. Select the FREE plan.
    3. Enter your email address to have a unique API key sent to you.
    4. You will receive your key via email shortly. Keep it safe.

Task 2: Project Setup

    1. Create a new project directory (e.g., movie-finder-api).
    2. Initialize a Node.js project: npm init -y.
    3. Install the required dependencies: express, axios, and dotenv.

    npm install express axios dotenv

    4. Create a .env file in the root of your project. Store your OMDb API key in it like this:

    OMDB_API_KEY=your_key_here

    5. Create a .gitignore file and add node_modules/ and .env to it. This is a critical security step.

Task 3: Application Structure

Your application must be structured with separate directories for routes and controllers.

    1. Create a server.js file in the root directory. This will be your main entry point.
    2. Create a routes directory. Inside it, create a movieRoutes.js file.
    3. Create a controllers directory. Inside it, create a movieController.js file.

Task 4: Build the Server (server.js)

    1. In server.js, require and configure dotenv at the very top.
    2. Set up your Express application instance.
    3. The server should listen on a port of your choice (e.g., 3001), logging a message on startup.
    4. Import the routes from ./routes/movieRoutes.js.
    5. Mount your movie routes. All routes related to movies should be prefixed with /api. For example, a /search route in your router file will be accessible at /api/search.

Task 5: Create the Routes (routes/movieRoutes.js)

    1. Create an express.Router.
    2. Import the controller functions from ../controllers/movieController.js.
    3. Define two routes and associate them with the controller functions:
        - GET /search: This will handle movie searches.
        - GET /movies/:id: This will fetch details for a specific movie.
    4. Export the router.

Task 6: Implement Controller Logic (controllers/movieController.js)

This is where the main logic of your application will live.

1. searchMovies function:

    - This function will handle the GET /api/search route.
    - It should get the search term from a query parameter named title (i.e., req.query.title).
    - Validation: If the title query parameter is missing, it should respond with a 400 Bad Request status and a JSON error message like { "error": "Title query parameter is required" }.
    - It should make a GET request to the OMDb API using axios. The base URL is http://www.omdbapi.com/. You will need to include two query parameters in your request to OMDb:
        - s (for search term)
        - apikey (your key from process.env.OMDB_API_KEY)
    - If the request is successful, send the list of movies back to the client as JSON.
    - Implement try...catch for error handling.

2. getMovieDetails function:

    - This function will handle the GET /api/movies/:id route.
    - It should get the movie’s IMDb ID from the route parameters (req.params.id).
    - It should make a GET request to the OMDb API. This time, you will need to include two query parameters:
        - i (for IMDb ID)
        - apikey
    - If the request is successful, send the detailed movie data back to the client as JSON.
    - Implement try...catch for error handling.

## Tools

- HTML
- JavaScript
- Node.js
- Express.js

## Reflection Questions

This SBA was relatively easy and straightforward.  I encountered few errors.  I learned I should not use a semi-colon when adding the port to the .env file.  I had a small issue with the routing.  I put some of the url in the wrong file.  It was a little confusing between the server.js, controller, and router.  Once I got that fixed, it was smooth sailing.