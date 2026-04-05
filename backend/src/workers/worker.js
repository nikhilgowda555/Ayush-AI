require('dotenv').config();
const { Worker } = require('bullmq');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const { redisConnection } = require('../queue/queue');
const ChatQuery = require('../models/ChatQuery');
const orchestrationService = require('../services/orchestrationService');

// Connect DB for standalone worker process
connectDB();

const worker = new Worker('chat-processing', async job => {
  const { queryId, prompt } = job.data;
  console.log(`Processing Job for Query: ${queryId}`);

  try {
    // Mark as processing
    await ChatQuery.findByIdAndUpdate(queryId, { status: 'processing' });

    // Run AI Orchestration
    const result = await orchestrationService.processQuery(prompt);

    // Confidence threshold handling
    const finalStatus = result.aiDraft.confidenceScore < 0.60 ? 'rejected' : 'pending_verification';

    // Update DB with Draft
    await ChatQuery.findByIdAndUpdate(queryId, {
      isEmergency: result.isEmergency,
      aiDraft: result.aiDraft,
      status: finalStatus,
      $push: {
        auditLogs: {
          action: 'AI_PROCESSING_COMPLETED',
          notes: `Confidence: ${result.aiDraft.confidenceScore}. Emergency: ${result.isEmergency}`
        }
      }
    });

    console.log(`Job Complete: ${queryId} - Status: ${finalStatus}`);

  } catch (error) {
    console.error(`Job Failed ${queryId}:`, error);
    await ChatQuery.findByIdAndUpdate(queryId, { 
      status: 'rejected',
      doctorNote: 'System error during AI processing.'
    });
  }
}, { connection: redisConnection });

worker.on('failed', (job, err) => {
  console.log(`Worker Job ${job.id} failed with error ${err.message}`);
});

console.log('Ayush AI Background Worker started...');
