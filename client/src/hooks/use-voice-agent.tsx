import { useState, useCallback, useRef } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { VoiceRecorder, AudioPlayer } from '@/lib/voice-utils';
import { apiRequest } from '@/lib/queryClient';
import type { VoiceState, ConversationMessage, AgentResponse } from '@shared/types';

export function useVoiceAgent() {
  const [voiceState, setVoiceState] = useState<VoiceState>({
    status: 'idle',
    isRecording: false,
    isPlaying: false
  });

  const queryClient = useQueryClient();
  const voiceRecorder = useRef(new VoiceRecorder());
  const audioPlayer = useRef(new AudioPlayer());

  // Get conversation history
  const { data: conversationHistory = [], isLoading } = useQuery({
    queryKey: ['/api/conversation/history'],
    select: (data: any) => data.history as ConversationMessage[]
  });

  // Process voice message
  const voiceMessageMutation = useMutation({
    mutationFn: async (audioBlob: Blob) => {
      const formData = new FormData();
      formData.append('audio', audioBlob);
      
      const response = await fetch('/api/voice/process', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to process voice message');
      }

      return response.json() as Promise<AgentResponse>;
    },
    onSuccess: async (response: AgentResponse) => {
      setVoiceState(prev => ({ ...prev, status: 'speaking', currentMessage: response.message }));
      
      if (response.audioUrl) {
        try {
          await audioPlayer.current.playAudio(response.audioUrl);
          setVoiceState(prev => ({ ...prev, status: 'idle', currentMessage: undefined }));
        } catch (error) {
          setVoiceState(prev => ({ ...prev, status: 'idle', error: 'Failed to play audio response' }));
        }
      } else {
        setVoiceState(prev => ({ ...prev, status: 'idle', currentMessage: undefined }));
      }

      queryClient.invalidateQueries({ queryKey: ['/api/conversation/history'] });
    },
    onError: (error: Error) => {
      setVoiceState(prev => ({ ...prev, status: 'idle', error: error.message }));
    }
  });

  // Process text message
  const textMessageMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest('POST', '/api/chat/message', { message });
      return response.json() as Promise<AgentResponse>;
    },
    onSuccess: (response: AgentResponse) => {
      queryClient.invalidateQueries({ queryKey: ['/api/conversation/history'] });
    }
  });

  // Clear conversation history
  const clearHistoryMutation = useMutation({
    mutationFn: async () => {
      await apiRequest('DELETE', '/api/conversation/history');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/conversation/history'] });
    }
  });

  const startVoiceRecording = useCallback(async () => {
    try {
      setVoiceState(prev => ({ ...prev, status: 'listening', isRecording: true, error: undefined }));
      await voiceRecorder.current.startRecording();
    } catch (error) {
      setVoiceState(prev => ({ 
        ...prev, 
        status: 'idle', 
        isRecording: false, 
        error: (error as Error).message 
      }));
    }
  }, []);

  const stopVoiceRecording = useCallback(async () => {
    try {
      setVoiceState(prev => ({ ...prev, status: 'processing', isRecording: false }));
      const audioBlob = await voiceRecorder.current.stopRecording();
      voiceMessageMutation.mutate(audioBlob);
    } catch (error) {
      setVoiceState(prev => ({ 
        ...prev, 
        status: 'idle', 
        error: (error as Error).message 
      }));
    }
  }, [voiceMessageMutation]);

  const toggleVoiceRecording = useCallback(async () => {
    if (voiceState.isRecording) {
      await stopVoiceRecording();
    } else if (voiceState.status === 'idle') {
      await startVoiceRecording();
    }
  }, [voiceState.isRecording, voiceState.status, startVoiceRecording, stopVoiceRecording]);

  const sendTextMessage = useCallback((message: string) => {
    textMessageMutation.mutate(message);
  }, [textMessageMutation]);

  const clearHistory = useCallback(() => {
    clearHistoryMutation.mutate();
  }, [clearHistoryMutation]);

  return {
    voiceState,
    conversationHistory,
    isLoading,
    toggleVoiceRecording,
    sendTextMessage,
    clearHistory,
    isProcessing: voiceMessageMutation.isPending || textMessageMutation.isPending
  };
}
