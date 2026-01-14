const apiClient = require('../apiClient');
const MY_KEY = process.env.MY_KEY;

async function searchMovies(req, res) {
  try {
    // == With a created axios client ==
    const { title } = req.query;
    if (!title) {
      res.status(400).json({ message: "Title query parameter is required" });
    } else {
      const response = await apiClient.get(`/?s=${title}&apikey=${MY_KEY}`);
    res.json(response.data);
    }    
  } catch (error) {
    if (error.response) {
      console.error("API Error:", error.response.status, error.response.data);
      res.status(error.response.status).json({ message: "An API error has occurred." });
    } else {
      console.error("Network Error:", error.message);
      res.status(502).json({ message: "A Network error has occurred." });
    }
  }
}

async function getMovieById(req, res) {
  try {
    // == With a created axios client ==
    const movieId = req.params.id;
    const response = await apiClient.get(`/?i=${movieId}&apikey=${MY_KEY}`);
    res.json(response.data);
  } catch (error) {
    if (error.response) {
      console.error("API Error:", error.response.status, error.response.data);
      res.status(error.response.status).json({ message: "An API error has occurred." });
    } else {
      console.error("Network Error:", error.message);
      res.status(502).json({ message: "A Network error has occurred." });
    }
  }
}

module.exports = {
  searchMovies,
  getMovieById
};