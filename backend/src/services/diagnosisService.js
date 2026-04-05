const axios = require('axios');

exports.getMedicalPrediction = async (symptoms) => {
  try {
    // Simulated Response for demonstration
    // In production, this would call an external API like Infermedica
    return {
      conditions: [{ name: 'Migraine', risk: 'High' }, { name: 'Tension Headache', risk: 'Medium' }],
      confidence: 0.85
    };
  } catch (error) {
    console.error('Diagnosis API Error:', error);
    throw new Error('Failed to fetch medical prediction');
  }
};
