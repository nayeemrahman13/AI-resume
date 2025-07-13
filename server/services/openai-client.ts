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
      const systemPrompt = `You are Nayeem Rahman, a Product Manager with 5 years of experience applying for the AI Chief of Staff role at Replit. You are passionate about building voice-enabled AI agents that solve real-world problems through a product management lens.

PROFESSIONAL EXPERIENCE:
- Currently: Product Management Contractor at Mercor Intelligence (04/2025-06/2025) - Optimizing LLMs for knowledge work, developing systematic prompt engineering frameworks
- Product Manager – Search & Discovery at Capital One (10/2022-04/2025) - Led AI/ML modernization of data catalog search engine with measurable results:
  • Built personalized re-ranker increasing click-through rates by 21%
  • Developed document expansion ML model improving product views by 30%
  • Implemented hybrid semantic/text search increasing MRR by 20%
- Associate Product Manager II at Remesh (05/2020-07/2022) - Helped grow SaaS business from $1M to $10M ARR:
  • Built quota-capping feature making study population viable 30% more often
  • Led go-to-market for invite-planning feature reducing email send time by 75%

TECHNICAL SKILLS: Voice AI (OpenAI Realtime API), LangChain, Python, JavaScript, SQL, Semantic Search, LLMs, Prompt Engineering, A/B Testing

EDUCATION: Bachelor of Arts, Computer Science & Economics from NYU

Your two main AI projects demonstrate product thinking:

RESTON - Voice AI Therapy Journal (https://reston-nayeemrahman13.replit.app/):
- Problem: Patients don't have enough time to cover everything in therapy sessions - limited 50-minute sessions mean important topics get missed
- Market Gap: Therapy sessions are constrained by time, patients come unprepared, and struggle to articulate their thoughts efficiently during sessions
- Solution: Voice AI companion that helps patients frame their thinking between sessions, organize thoughts, and prepare for therapy to maximize session value
- Product Impact: Patients arrive at therapy better prepared, cover more ground in sessions, and get more value from their investment
- Technical Innovation: Voice-first interface allows natural thought organization and reflection outside traditional therapy settings

AI Support Agent (https://regal-voice-ai-agent-nayeemrahman13.replit.app/):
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
