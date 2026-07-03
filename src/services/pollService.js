const Poll = require('../models/Poll');
const { connectDB } = require('../config/database');

function serializePoll(poll) {
  return {
    id: poll._id.toString(),
    question: poll.question,
    options: poll.options.map((option, index) => ({
      id: index,
      text: option.text,
      votes: option.votes
    }))
  };
}

async function createPoll(payload) {
  await connectDB();

  const { question, options } = payload;

  if (!question || !Array.isArray(options) || options.length < 2) {
    throw new Error('Question and at least two options are required');
  }

  const poll = await Poll.create({
    question,
    options: options.map((option) => ({ text: String(option), votes: 0 }))
  });

  return serializePoll(poll);
}

async function listPolls() {
  await connectDB();

  const polls = await Poll.find().sort({ createdAt: 1 });
  return polls.map(serializePoll);
}

async function getPoll(pollId) {
  await connectDB();

  const poll = await Poll.findById(pollId);
  if (!poll) {
    throw new Error('Poll not found');
  }

  return serializePoll(poll);
}

async function voteOnPoll(pollId, payload, voterIp) {
  await connectDB();

  const poll = await Poll.findById(pollId);
  if (!poll) {
    throw new Error('Poll not found');
  }

  if (poll.voters.includes(voterIp)) {
    throw new Error('You have already voted on this poll');
  }

  const { optionIndex } = payload;
  if (!Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex >= poll.options.length) {
    throw new Error('Invalid option index');
  }

  poll.options[optionIndex].votes += 1;
  poll.voters.push(voterIp);
  await poll.save();

  return serializePoll(poll);
}

module.exports = {
  createPoll,
  listPolls,
  getPoll,
  voteOnPoll
};
