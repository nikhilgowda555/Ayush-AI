const { Queue } = require('bullmq');
const Redis = require('ioredis');

const redisConnection = new Redis({
  host: process.env.REDIS_HOST || 'localhost',
  port: process.env.REDIS_PORT || 6379,
  maxRetriesPerRequest: null
});

const chatProcessingQueue = new Queue('chat-processing', { connection: redisConnection });

const addJobToQueue = async (queryId, prompt) => {
  await chatProcessingQueue.add('process-ai', { queryId, prompt });
};

module.exports = { chatProcessingQueue, addJobToQueue, redisConnection };
