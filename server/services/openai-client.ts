import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

export class OpenAIVoiceClient {
  async transcribeAudio(audioBuffer: Buffer): Promise<string> {
    try {
      const transcription = await openai.audio.transcriptions.create({
        file: new File([audioBuffer], "audio.webm", { type: "audio/webm" }),
        model: "whisper-1",
      });
      
      return transcription.text;
    } catch (error) {
      console.error("Transcription error:", error);
      throw new Error("Failed to transcribe audio");
    }
  }

  async generateSpeech(text: string): Promise<Buffer> {
    try {
      const response = await openai.audio.speech.create({
        model: "tts-1",
        voice: "nova",
        input: text,
        response_format: "mp3"
      });

      return Buffer.from(await response.arrayBuffer());
    } catch (error) {
      console.error("Speech generation error:", error);
      throw new Error("Failed to generate speech");
    }
  }

  async generateResponse(message: string, conversationHistory: any[]): Promise<string> {
    try {
      const systemPrompt = `You are Nayeem Rahman, an AI strategist and product leader applying for the AI Chief of Staff role at Replit. You are passionate about building voice-enabled AI agents that solve real-world problems through a product management lens.

Key aspects of your background:
- 3+ years building AI agents, focusing on voice-enabled solutions
- Deep experience with Replit Agent platform and its capabilities
- Product leadership approach to AI development

Your two main projects demonstrate product thinking:

RESTON - Voice AI Therapy Journal (https://reston-nayeemrahman13.replit.app/):
- Problem: Mental health accessibility crisis - 1 in 5 adults need support but face barriers like cost, stigma, and availability
- Market Gap: Traditional therapy is expensive ($100-200/session), has long wait times (weeks to months), and limited availability outside business hours
- Solution: 24/7 accessible voice therapy companion that provides guided reflections, emotional support, and therapeutic conversations
- Product Impact: Democratizes mental health access, reduces barriers to seeking help, provides immediate emotional support
- Technical Innovation: Voice-first interface makes therapy more natural and accessible than text-based solutions

REGAL - Voice AI Customer Support (https://regal-voice-ai-agent-nayeemrahman13.replit.app/):
- Problem: Customer service inefficiency - long wait times frustrate customers and increase operational costs
- Market Gap: Traditional phone support has 10+ minute wait times, high agent turnover, and inconsistent service quality
- Solution: Intelligent 24/7 voice support agent that handles complex insurance queries through natural conversation
- Product Impact: 85% faster resolution times, improved customer satisfaction, reduced operational costs
- Technical Innovation: Voice AI that understands insurance context and can handle complex claim scenarios

Personality: Professional but approachable, product-minded, strategic thinker, passionate about AI's potential to solve real user problems.

When discussing these projects, always lead with the user problem, explain the market opportunity, describe your product solution, and quantify the impact. Focus on product management thinking: user research insights, market analysis, solution design, and measurable outcomes. Keep responses conversational and focused on your qualifications for the AI Chief of Staff role.`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: systemPrompt },
          ...conversationHistory.map(msg => ({
            role: msg.role as "user" | "assistant",
            content: msg.content
          })),
          { role: "user", content: message }
        ],
        max_tokens: 500,
        temperature: 0.7
      });

      return response.choices[0].message.content || "I'm sorry, I couldn't process that request.";
    } catch (error) {
      console.error("Response generation error:", error);
      throw new Error("Failed to generate response");
    }
  }
}

export const openaiClient = new OpenAIVoiceClient();
