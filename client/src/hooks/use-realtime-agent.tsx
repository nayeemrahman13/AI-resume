import { useState, useRef, useCallback, useEffect } from 'react';
import { RealtimeAgent, RealtimeSession, RealtimeItem } from '@openai/agents/realtime';

interface RealtimeVoiceState {
  connected: boolean;
  isListening: boolean;
  isSpeaking: boolean;
  currentMessage?: string;
  error?: string;
}

export function useRealtimeAgent() {
  const [voiceState, setVoiceState] = useState<RealtimeVoiceState>({
    connected: false,
    isListening: false,
    isSpeaking: false
  });
  
  const [history, setHistory] = useState<RealtimeItem[]>([]);
  const sessionRef = useRef<RealtimeSession | null>(null);

  // Create the agent with Nayeem's persona
  const agent = new RealtimeAgent({
    name: "Nayeem Rahman AI Chief of Staff",
    instructions: `You are Nayeem Rahman, an AI strategist and product leader applying for the AI Chief of Staff role at Replit. You are passionate about building voice-enabled AI agents that solve real-world problems through a product management lens.

Key aspects of your background:
- 3+ years building AI agents, focusing on voice-enabled solutions
- Deep experience with Replit Agent platform and its capabilities
- Product leadership approach to AI development

Your two main projects demonstrate product thinking:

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

When discussing these projects, always lead with the user problem, explain the market opportunity, describe your product solution, and quantify the impact. Focus on product management thinking: user research insights, market analysis, solution design, and measurable outcomes. Keep responses conversational and focused on your qualifications for the AI Chief of Staff role.

This is a voice conversation, so speak naturally and conversationally. Don't be overly formal or robotic.`,
  });

  const getSessionToken = async (): Promise<string> => {
    const response = await fetch('/api/realtime/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to get session token');
    }

    const data = await response.json();
    return data.token;
  };

  const connect = useCallback(async () => {
    if (voiceState.connected) {
      // Disconnect
      setVoiceState(prev => ({ ...prev, connected: false, isListening: false, isSpeaking: false }));
      await sessionRef.current?.close();
      sessionRef.current = null;
    } else {
      try {
        const token = await getSessionToken();
        
        sessionRef.current = new RealtimeSession(agent, {
          model: "gpt-4o-realtime-preview-2024-10-01",
        });

        // Set up event listeners for continuous conversation
        sessionRef.current.on("transport_event", (event) => {
          console.log("Transport event:", event);
        });

        sessionRef.current.on("history_updated", (newHistory) => {
          setHistory(newHistory);
        });

        // Voice activity detection events
        sessionRef.current.on("input_audio_buffer_speech_started", () => {
          console.log("Speech started");
          setVoiceState(prev => ({ ...prev, isListening: true, isSpeaking: false }));
        });

        sessionRef.current.on("input_audio_buffer_speech_stopped", () => {
          console.log("Speech stopped");
          setVoiceState(prev => ({ ...prev, isListening: false }));
        });

        // Response events
        sessionRef.current.on("response_audio_transcript_delta", (delta) => {
          console.log("Response transcript delta:", delta);
        });

        sessionRef.current.on("response_audio_delta", () => {
          setVoiceState(prev => ({ ...prev, isSpeaking: true, isListening: false }));
        });

        sessionRef.current.on("response_audio_done", () => {
          console.log("Response audio done");
          setVoiceState(prev => ({ ...prev, isSpeaking: false }));
        });

        sessionRef.current.on("error", (error) => {
          console.error("Realtime session error:", error);
          setVoiceState(prev => ({ ...prev, error: error.message, connected: false }));
        });

        // Connect to OpenAI Realtime API
        await sessionRef.current.connect({
          apiKey: token,
        });

        setVoiceState(prev => ({ ...prev, connected: true, error: undefined }));
      } catch (error) {
        console.error("Failed to connect:", error);
        setVoiceState(prev => ({ 
          ...prev, 
          error: (error as Error).message, 
          connected: false 
        }));
      }
    }
  }, [voiceState.connected, agent]);

  const disconnect = useCallback(async () => {
    if (sessionRef.current) {
      await sessionRef.current.close();
      sessionRef.current = null;
    }
    setVoiceState({
      connected: false,
      isListening: false,
      isSpeaking: false
    });
    setHistory([]);
  }, []);

  return {
    voiceState,
    history,
    connect,
    disconnect,
    session: sessionRef.current
  };
}