const pollService = require('../services/pollService');

exports.createPoll = async (req, res) => {
  try {
    const poll = await pollService.createPoll(req.body);
    return res.status(201).json(poll);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

exports.listPolls = async (_req, res) => {
  const polls = await pollService.listPolls();
  return res.json(polls);
};

exports.voteOnPoll = async (req, res) => {
  try {
    const clientIp = req.ip || req.headers['x-forwarded-for'] || 'unknown';
    const poll = await pollService.voteOnPoll(req.params.id, req.body, clientIp);
    return res.status(201).json(poll);
  } catch (error) {
    if (error.message === 'Poll not found') {
      return res.status(404).json({ error: error.message });
    }

    if (error.message === 'You have already voted on this poll') {
      return res.status(409).json({ error: error.message });
    }

    return res.status(400).json({ error: error.message });
  }
};

exports.getPoll = async (req, res) => {
  try {
    const poll = await pollService.getPoll(req.params.id);
    return res.json(poll);
  } catch (error) {
    return res.status(404).json({ error: error.message });
  }
};
