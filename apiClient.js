const axios = require('axios');
const MY_KEY = process.env.MY_KEY;

const apiClient = axios.create({
  baseURL: 'http://www.omdbapi.com'
});

module.exports = apiClient;