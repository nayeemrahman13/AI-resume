import { useState, useRef, useCallback, useEffect } from 'react';
import { VoiceRecorder, AudioPlayer } from '@/lib/voice-utils';
import { apiRequest } from '@/lib/queryClient';
import type { VoiceState, AgentResponse } from '@shared/types';

interface ContinuousVoiceState extends VoiceState {
  isConnected: boolean;
  autoListen: boolean;
}

export function ContinuousVoiceInterface() {
  const [voiceState, setVoiceState] = useState<ContinuousVoiceState>({
    status: 'idle',
    isRecording: false,
    isPlaying: false,
    isConnected: false,
    autoListen: true
  });

  const voiceRecorder = useRef(new VoiceRecorder());
  const audioPlayer = useRef(new AudioPlayer());
  const [conversationHistory, setConversationHistory] = useState<any[]>([]);
  const autoListenTimeoutRef = useRef<NodeJS.Timeout>();

  const processVoiceMessage = async (audioBlob: Blob): Promise<AgentResponse> => {
    const formData = new FormData();
    formData.append('audio', audioBlob);
    
    const response = await fetch('/api/voice/process', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to process voice message');
    }

    return response.json();
  };

  const startListening = useCallback(async () => {
    if (!voiceState.isConnected) return;
    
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
  }, [voiceState.isConnected]);

  const stopListening = useCallback(async () => {
    try {
      setVoiceState(prev => ({ ...prev, status: 'processing', isRecording: false }));
      const audioBlob = await voiceRecorder.current.stopRecording();
      
      const response = await processVoiceMessage(audioBlob);
      
      // Add to history
      setConversationHistory(prev => [
        ...prev,
        { role: 'user', content: 'Voice message', timestamp: new Date() },
        { role: 'assistant', content: response.message, timestamp: new Date() }
      ]);

      // Play response
      setVoiceState(prev => ({ ...prev, status: 'speaking', currentMessage: response.message }));
      
      if (response.audioUrl) {
        await audioPlayer.current.playAudio(response.audioUrl);
      }

      // Auto-restart listening after response
      setVoiceState(prev => ({ ...prev, status: 'idle', currentMessage: undefined }));
      
      if (voiceState.autoListen && voiceState.isConnected) {
        autoListenTimeoutRef.current = setTimeout(() => {
          startListening();
        }, 1000); // 1 second delay before auto-listening again
      }

    } catch (error) {
      setVoiceState(prev => ({ 
        ...prev, 
        status: 'idle', 
        error: (error as Error).message 
      }));
    }
  }, [voiceState.autoListen, voiceState.isConnected, startListening]);

  const toggleConnection = useCallback(async () => {
    if (voiceState.isConnected) {
      // Disconnect
      if (autoListenTimeoutRef.current) {
        clearTimeout(autoListenTimeoutRef.current);
      }
      if (voiceRecorder.current.isRecording()) {
        await voiceRecorder.current.stopRecording();
      }
      audioPlayer.current.stopAudio();
      
      setVoiceState(prev => ({ 
        ...prev, 
        isConnected: false, 
        status: 'idle', 
        isRecording: false, 
        isPlaying: false 
      }));
      setConversationHistory([]);
    } else {
      // Connect and start listening
      setVoiceState(prev => ({ ...prev, isConnected: true }));
      
      // Give a brief moment then start listening
      setTimeout(() => {
        startListening();
      }, 500);
    }
  }, [voiceState.isConnected, startListening]);

  const toggleAutoListen = useCallback(() => {
    setVoiceState(prev => ({ ...prev, autoListen: !prev.autoListen }));
  }, []);

  // Voice activity detection simulation (using manual controls for now)
  const handleManualToggle = useCallback(async () => {
    if (voiceState.isRecording) {
      await stopListening();
    } else if (voiceState.status === 'idle' && voiceState.isConnected) {
      await startListening();
    }
  }, [voiceState.isRecording, voiceState.status, voiceState.isConnected, startListening, stopListening]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (autoListenTimeoutRef.current) {
        clearTimeout(autoListenTimeoutRef.current);
      }
    };
  }, []);

  const getVoiceButtonContent = () => {
    if (!voiceState.isConnected) {
      return <i className="fas fa-power-off text-white text-3xl"></i>;
    }

    switch (voiceState.status) {
      case 'listening':
        return (
          <div className="voice-visualizer flex items-center justify-center gap-1">
            <div className="voice-bar w-1 bg-gradient-to-t from-replit-teal to-green-400 rounded-sm animate-voice-wave h-6"></div>
            <div className="voice-bar w-1 bg-gradient-to-t from-replit-teal to-green-400 rounded-sm animate-voice-wave h-8" style={{ animationDelay: '0.1s' }}></div>
            <div className="voice-bar w-1 bg-gradient-to-t from-replit-teal to-green-400 rounded-sm animate-voice-wave h-4" style={{ animationDelay: '0.2s' }}></div>
            <div className="voice-bar w-1 bg-gradient-to-t from-replit-teal to-green-400 rounded-sm animate-voice-wave h-7" style={{ animationDelay: '0.3s' }}></div>
            <div className="voice-bar w-1 bg-gradient-to-t from-replit-teal to-green-400 rounded-sm animate-voice-wave h-5" style={{ animationDelay: '0.4s' }}></div>
          </div>
        );
      case 'processing':
        return <i className="fas fa-brain text-white text-3xl animate-pulse"></i>;
      case 'speaking':
        return <i className="fas fa-volume-up text-white text-3xl animate-bounce"></i>;
      default:
        return <i className="fas fa-microphone text-white text-3xl"></i>;
    }
  };

  const getStatusText = () => {
    if (!voiceState.isConnected) {
      return 'Ready to start continuous conversation';
    }

    switch (voiceState.status) {
      case 'listening':
        return 'Listening...';
      case 'processing':
        return 'Processing your question...';
      case 'speaking':
        return 'Speaking...';
      default:
        return 'Connected - Tap to talk';
    }
  };

  const getInstructionText = () => {
    if (!voiceState.isConnected) {
      return 'Click to start natural conversation flow';
    }

    switch (voiceState.status) {
      case 'listening':
        return 'Ask me about my experience or projects';
      case 'processing':
        return 'Analyzing your question...';
      case 'speaking':
        return 'Sharing my insights with you';
      default:
        return 'Tap microphone to speak, I\'ll respond and listen again';
    }
  };

  const getButtonClasses = () => {
    let baseClasses = "relative w-32 h-32 bg-gradient-to-br rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 focus:outline-none";
    
    if (!voiceState.isConnected) {
      return `${baseClasses} from-gray-500 to-gray-600`;
    }

    switch (voiceState.status) {
      case 'listening':
        return `${baseClasses} from-replit-teal to-green-500 ring-4 ring-replit-teal/30 animate-glow`;
      case 'speaking':
        return `${baseClasses} from-replit-orange to-red-500 ring-4 ring-replit-orange/30 animate-pulse`;
      case 'processing':
        return `${baseClasses} from-purple-500 to-blue-500 ring-4 ring-purple-400/30 animate-pulse`;
      default:
        return `${baseClasses} from-replit-orange to-red-500 ring-4 ring-green-400/30`;
    }
  };

  return (
    <section className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 mb-8">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Continuous Voice Conversation</h3>
        <p className="text-gray-600 mb-8">
          Experience natural, flowing conversation about my background and product leadership approach.
        </p>
        
        <div className="relative inline-block mb-6">
          {voiceState.status === 'speaking' && (
            <div className="absolute inset-0 rounded-full border-4 border-replit-orange animate-pulse-ring opacity-75"></div>
          )}
          {voiceState.status === 'listening' && (
            <div className="absolute inset-0 rounded-full border-4 border-replit-teal animate-pulse-ring opacity-50" style={{ animationDelay: '0.5s' }}></div>
          )}
          
          <button 
            className={getButtonClasses()}
            onClick={voiceState.isConnected ? handleManualToggle : toggleConnection}
            disabled={voiceState.status === 'processing'}
          >
            <div className="flex items-center justify-center h-full">
              {getVoiceButtonContent()}
            </div>
          </button>
        </div>
        
        <div className="mb-6">
          <p className="text-lg font-medium text-gray-700">{getStatusText()}</p>
          <p className="text-sm text-gray-500 mt-1">{getInstructionText()}</p>
          {voiceState.error && (
            <p className="text-sm text-red-600 mt-2">{voiceState.error}</p>
          )}
        </div>

        {voiceState.isConnected && (
          <div className="flex justify-center gap-4 mb-6">
            <button 
              onClick={toggleConnection}
              className="px-4 py-2 bg-red-100 hover:bg-red-200 rounded-lg text-red-700 transition-colors"
            >
              <i className="fas fa-stop mr-2"></i>End Conversation
            </button>
            
            <button 
              onClick={toggleAutoListen}
              className={`px-4 py-2 rounded-lg transition-colors ${
                voiceState.autoListen 
                  ? 'bg-green-100 hover:bg-green-200 text-green-700' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              <i className={`fas ${voiceState.autoListen ? 'fa-volume-up' : 'fa-volume-mute'} mr-2`}></i>
              Auto-listen: {voiceState.autoListen ? 'On' : 'Off'}
            </button>
          </div>
        )}
        
        {/* Live Conversation History */}
        {conversationHistory.length > 0 && (
          <div className="mt-8 p-4 bg-gray-50 rounded-lg max-h-64 overflow-y-auto">
            <h4 className="font-semibold text-gray-900 mb-3">Live Conversation</h4>
            <div className="space-y-2 text-left">
              {conversationHistory.slice(-6).map((message, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                    message.role === 'user' 
                      ? 'bg-blue-100' 
                      : 'bg-replit-orange'
                  }`}>
                    <i className={`text-xs ${
                      message.role === 'user'
                        ? 'fas fa-user text-blue-600'
                        : 'fas fa-robot text-white'
                    }`}></i>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-800">
                      <span className="font-medium">{message.role === 'user' ? 'You' : 'Nayeem'}:</span> {message.content.length > 100 ? message.content.substring(0, 100) + '...' : message.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
            <i className="fas fa-info-circle mr-2"></i>
            How Continuous Conversation Works
          </h4>
          <p className="text-sm text-blue-700">
            Click "Start" to begin → Speak when listening → I'll respond → Automatically ready for your next question. 
            You can manually tap the microphone or let auto-listen handle the flow.
          </p>
        </div>
      </div>
    </section>
  );
}