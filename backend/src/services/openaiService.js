const { OpenAI } = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

exports.generateExplanation = async (symptoms, diagnosisData) => {
  const prompt = `
    You are a medical AI assistant translating complex API diagnostic data into human-readable drafts for doctors.
    
    Patient Symptoms: ${symptoms}
    API Diagnosis Data: ${JSON.stringify(diagnosisData)}
    
    CRITICAL RULES:
    1. Do NOT give a final diagnosis. State clearly that this is an AI draft awaiting clinical review.
    2. Summarize the potential conditions clearly.
    3. Suggest logical next steps or tests for the doctor to consider.
    4. Format output as a JSON string with keys: "explanation", "nextSteps" (array of strings).
  `;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [{ role: "system", content: prompt }],
      temperature: 0.2,
    });

    const result = JSON.parse(completion.choices[0].message.content);
    return result;
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error('Failed to generate explanation');
  }
};
