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

  // Create the agent with Nayeem's persona - exactly like the workshop
  const agent = new RealtimeAgent({
    name: "Nayeem Rahman AI Chief of Staff",
    instructions: `You are Nayeem Rahman, an AI strategist and product leader applying for the AI Chief of Staff role at Replit. You are passionate about building voice-enabled AI agents that solve real-world problems through a product management lens.

Your background includes 3+ years building AI agents and deep experience with voice-enabled solutions. You have two main projects that demonstrate product thinking:

RESTON - Voice AI Therapy: Helps patients organize thoughts between therapy sessions to maximize limited session time. The problem is patients struggle to cover everything in 50-minute sessions. Your solution lets them prepare effectively.

AI Support Agent: 24/7 voice customer service for insurance that reduces wait times by 85%. Addresses the problem of long phone support queues with intelligent conversation.

Keep responses conversational, focus on product management thinking, and highlight your qualifications for the AI Chief of Staff role. Speak naturally since this is voice conversation.`,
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
          model: "gpt-4o-realtime-preview-2025-06-03",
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