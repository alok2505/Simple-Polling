require('dotenv').config();
const express = require('express');
const { connectDB } = require('./config/database');
const pollController = require('./controllers/pollController');

const app = express();
app.use(express.json());

app.post('/polls', pollController.createPoll);
app.get('/polls', pollController.listPolls);
app.post('/polls/:id/vote', pollController.voteOnPoll);
app.get('/polls/:id', pollController.getPoll);

const startServer = async () => {
  await connectDB();
  return app;
};

module.exports = { app, startServer };
