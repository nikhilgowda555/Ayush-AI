const ChatQuery = require('../models/ChatQuery');
const { addJobToQueue } = require('../queue/queue');

exports.createChatQuery = async (req, res, next) => {
  try {
    const { prompt, type } = req.body;
    const userId = req.user.id; 

    // Create initial query
    const query = await ChatQuery.create({
      userId,
      type,
      prompt,
      status: 'queued'
    });

    // Push to Redis/BullMQ
    await addJobToQueue(query._id, prompt);

    res.status(201).json({
      success: true,
      message: 'Query submitted and queued for AI processing.',
      queryId: query._id
    });
  } catch (error) {
    next(error);
  }
};

exports.getUserHistory = async (req, res, next) => {
  try {
    const userId = req.user.id;
    // Patient ONLY sees verified responses
    const history = await ChatQuery.find({ 
      userId, 
      status: 'verified' 
    }).sort('-createdAt');

    res.status(200).json({ success: true, data: history });
  } catch (error) {
    next(error);
  }
};
