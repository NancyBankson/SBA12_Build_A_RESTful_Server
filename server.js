require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;
const movieRouter = require('./routes/movieRoutes');

app.use(express.json());
app.use(express.urlencoded());

app.use('/api', movieRouter);

app.get('/', (req, res) => {
  res.send("<h1>Movie API</h1><p>Add /api/search and query string to search by title</p><p>example: http://localhost:3000/api/search?title=lord%20of%20the%20rings</p><p>Add /api/movies/id to search by Id</p><p>example: http://localhost:3000/api/movies/tt3896198</p>");
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});