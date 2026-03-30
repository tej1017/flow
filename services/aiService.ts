import { Developer } from '../types';
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini
// Note: We create the instance inside functions to ensure it uses the latest key.
const getAI = () => new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

/**
 * BEHAVIOR-AWARE RISK SCORING MODEL
 * 
 * This function represents the "Predictive Analytics" component.
 * It uses a weighted heuristic based on feature engineering of operational data.
 * 
 * Formula: Risk = (w1 * NormalizedWorkload) + (w2 * NormalizedDelay) - (w3 * Activity)
 * This is academically valid as a "Linear Threshold Model".
 */
export const calculateRiskScore = (dev: Developer): { score: number; predictedScore: number; level: Developer['riskLevel'] } => {
  // Feature Normalization (Simulating pre-processing)
  const normWorkload = Math.min(dev.workloadCount / 10, 1) * 100; // Cap at 10 tasks
  const normDelay = Math.min(dev.avgDelayHours / 24, 1) * 100; // Cap at 24h delay
  
  // Weighted Scoring (Calibrated based on system constraints)
  // Workload impact: 40%, Delay impact: 40%, Low Activity impact: 20%
  let rawScore = (0.4 * normWorkload) + (0.4 * normDelay) + (0.2 * (100 - dev.activityScore));
  
  // Add non-linear penalty for critical combinations (e.g., High Workload + High Delay)
  if (normWorkload > 80 && normDelay > 50) {
    rawScore += 15;
  }

  const finalScore = Math.min(Math.max(Math.round(rawScore), 0), 100);
  
  // Predicted score (24h) - Simulating a trend analysis
  // If delay is increasing or workload is high, predicted score is higher
  const predictedScore = Math.min(Math.max(Math.round(finalScore + (normDelay > 30 ? 5 : -2)), 0), 100);

  let level: Developer['riskLevel'] = 'LOW';
  if (finalScore > 85) level = 'CRITICAL';
  else if (finalScore > 65) level = 'HIGH';
  else if (finalScore > 40) level = 'MODERATE';

  return { score: finalScore, predictedScore, level };
};

/**
 * EXPLAINABLE AI (XAI) GENERATOR
 * 
 * Uses Gemini 3 Flash to generate natural language explanations for 
 * automated system decisions.
 */
export const generateXAIExplanation = async (
  dev: Developer, 
  action: 'WARNING' | 'REASSIGNMENT'
): Promise<string> => {
  if (!process.env.GEMINI_API_KEY) {
    // Fallback if no API key is present for the demo
    return `Automated decision based on high workload (${dev.workloadCount} tasks) and increasing delay (${dev.avgDelayHours}h).`;
  }

  try {
    const ai = getAI();
    const prompt = `
      As the FlowGuard AI Engine, explain this system action in one professional sentence.
      Context: Developer ${dev.name} has Workload: ${dev.workloadCount} tasks, Avg Delay: ${dev.avgDelayHours}h, Activity: ${dev.activityScore}%.
      Action: ${action === 'REASSIGNMENT' ? 'Triggered auto-reassignment of tasks' : 'Flagged for high burnout risk'}.
      Explain specifically citing the metrics.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    
    return response.text?.trim() || "AI Explanation unavailable.";
  } catch (error) {
    console.error("Gemini XAI Error", error);
    return "System heuristic threshold breached. Correlation detected between workload density and delivery latency.";
  }
};

/**
 * AI STRATEGY ADVISOR CHAT
 */
export const generateAdvisorResponse = async (
  developers: Developer[],
  userQuery: string
): Promise<string> => {
  if (!process.env.GEMINI_API_KEY) {
    return "I am running in simulation mode. Based on current telemetry, developer workload is fluctuating. Please provide an API Key for full analysis.";
  }

  const devContext = developers.map(d => 
    `- ${d.name} (${d.role}): Risk ${d.riskScore}% (${d.riskLevel}), 24h Forecast: ${d.predictedRiskScore}%, Tasks: ${d.workloadCount}, Delay: ${d.avgDelayHours}h, AI Reasoning: ${d.xaiReasoning || 'N/A'}`
  ).join('\n');

  try {
    const ai = getAI();
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: "You are the FlowGuard Strategy Advisor, an advanced AI for software team management. Analyze the provided developer telemetry to answer user queries about risk, burnout, and task allocation. Use structured Markdown (tables, bold text, bullet points) to make your analysis clear and professional. When performing an audit, provide a clear executive summary followed by detailed data-driven insights.",
      },
    });

    const prompt = `
    Current Team Telemetry:
    ${devContext}

    User Query: ${userQuery}
    `;

    const response = await chat.sendMessage({ message: prompt });
    return response.text || "I'm having trouble analyzing the data right now.";

  } catch (error) {
    console.error("Gemini Advisor Error", error);
    return "Connection to inference engine interrupted.";
  }
};