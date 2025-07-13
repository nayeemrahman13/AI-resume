import { openaiClient } from './openai-client';
import type { ConversationMessage, AgentResponse } from '@shared/types';

export class VoiceAgent {
  private conversationHistory: ConversationMessage[] = [];

  async processVoiceMessage(audioBuffer: Buffer): Promise<AgentResponse> {
    try {
      // Transcribe audio to text
      const userMessage = await openaiClient.transcribeAudio(audioBuffer);
      
      // Add user message to history
      const userEntry: ConversationMessage = {
        id: Date.now().toString(),
        role: 'user',
        content: userMessage,
        timestamp: new Date()
      };
      this.conversationHistory.push(userEntry);

      // Generate AI response
      const responseText = await openaiClient.generateResponse(
        userMessage, 
        this.conversationHistory
      );

      // Generate speech audio
      const speechBuffer = await openaiClient.generateSpeech(responseText);
      const audioUrl = `data:audio/mp3;base64,${speechBuffer.toString('base64')}`;

      // Add assistant message to history
      const assistantEntry: ConversationMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseText,
        timestamp: new Date(),
        audioUrl
      };
      this.conversationHistory.push(assistantEntry);

      // Determine metadata
      const metadata = this.extractMetadata(userMessage, responseText);

      return {
        message: responseText,
        audioUrl,
        metadata
      };
    } catch (error) {
      console.error("Voice processing error:", error);
      throw new Error("Failed to process voice message");
    }
  }

  async processTextMessage(message: string): Promise<AgentResponse> {
    try {
      // Add user message to history
      const userEntry: ConversationMessage = {
        id: Date.now().toString(),
        role: 'user',
        content: message,
        timestamp: new Date()
      };
      this.conversationHistory.push(userEntry);

      // Generate AI response
      const responseText = await openaiClient.generateResponse(
        message, 
        this.conversationHistory
      );

      // Add assistant message to history
      const assistantEntry: ConversationMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseText,
        timestamp: new Date()
      };
      this.conversationHistory.push(assistantEntry);

      // Determine metadata
      const metadata = this.extractMetadata(message, responseText);

      return {
        message: responseText,
        metadata
      };
    } catch (error) {
      console.error("Text processing error:", error);
      throw new Error("Failed to process text message");
    }
  }

  getConversationHistory(): ConversationMessage[] {
    return this.conversationHistory;
  }

  clearHistory(): void {
    this.conversationHistory = [];
  }

  private extractMetadata(userMessage: string, response: string) {
    const lowerMessage = userMessage.toLowerCase();
    const lowerResponse = response.toLowerCase();
    
    let projectMentioned: string | undefined;
    let topicCategory: string | undefined;

    // Detect project mentions
    if (lowerMessage.includes('reston') || lowerResponse.includes('reston') || 
        lowerMessage.includes('therapy') || lowerMessage.includes('mental health')) {
      projectMentioned = 'reston';
    } else if (lowerMessage.includes('support agent') || lowerResponse.includes('support agent') || 
               lowerMessage.includes('customer support') || lowerMessage.includes('insurance')) {
      projectMentioned = 'ai-support-agent';
    }

    // Detect topic categories
    if (lowerMessage.includes('experience') || lowerMessage.includes('background')) {
      topicCategory = 'experience';
    } else if (lowerMessage.includes('vision') || lowerMessage.includes('future') || lowerMessage.includes('strategy')) {
      topicCategory = 'vision';
    } else if (lowerMessage.includes('project') || lowerMessage.includes('demo')) {
      topicCategory = 'projects';
    }

    return { projectMentioned, topicCategory };
  }
}

export const voiceAgent = new VoiceAgent();
