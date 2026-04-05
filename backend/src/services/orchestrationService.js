const diagnosisService = require('./diagnosisService');
const openaiService = require('./openaiService');

// Emergency Keywords
const EMERGENCY_KEYWORDS = ['chest pain', 'heart attack', 'stroke', 'bleeding heavily', 'can\'t breathe', 'suicide'];

exports.detectEmergency = (prompt) => {
  const lowerPrompt = prompt.toLowerCase();
  return EMERGENCY_KEYWORDS.some(keyword => lowerPrompt.includes(keyword));
};

exports.processQuery = async (prompt) => {
  const isEmergency = this.detectEmergency(prompt);
  
  // 1. Get structured prediction
  const diagnosisData = await diagnosisService.getMedicalPrediction(prompt);
  
  // 2. Format with LLM
  const { explanation, nextSteps } = await openaiService.generateExplanation(prompt, diagnosisData);

  return {
    isEmergency,
    aiDraft: {
      diagnosis: diagnosisData.conditions,
      confidenceScore: diagnosisData.confidence,
      explanation,
      nextSteps
    }
  };
};
