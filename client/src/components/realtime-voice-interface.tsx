import { useRealtimeAgent } from '@/hooks/use-realtime-agent';

export function RealtimeVoiceInterface() {
  const { voiceState, history, connect, disconnect } = useRealtimeAgent();

  // Filter to show only message items with actual content
  const conversationMessages = history
    .filter(item => item.type === 'message' && item.content)
    .slice(-10); // Show last 10 messages

  const getVoiceButtonContent = () => {
    if (!voiceState.connected) {
      return <i className="fas fa-microphone text-white text-3xl"></i>;
    }

    if (voiceState.isListening) {
      return (
        <div className="voice-visualizer flex items-center justify-center gap-1">
          <div className="voice-bar w-1 bg-gradient-to-t from-replit-teal to-green-400 rounded-sm animate-voice-wave h-6"></div>
          <div className="voice-bar w-1 bg-gradient-to-t from-replit-teal to-green-400 rounded-sm animate-voice-wave h-8" style={{ animationDelay: '0.1s' }}></div>
          <div className="voice-bar w-1 bg-gradient-to-t from-replit-teal to-green-400 rounded-sm animate-voice-wave h-4" style={{ animationDelay: '0.2s' }}></div>
          <div className="voice-bar w-1 bg-gradient-to-t from-replit-teal to-green-400 rounded-sm animate-voice-wave h-7" style={{ animationDelay: '0.3s' }}></div>
          <div className="voice-bar w-1 bg-gradient-to-t from-replit-teal to-green-400 rounded-sm animate-voice-wave h-5" style={{ animationDelay: '0.4s' }}></div>
        </div>
      );
    }

    if (voiceState.isSpeaking) {
      return <i className="fas fa-volume-up text-white text-3xl animate-bounce"></i>;
    }

    return <i className="fas fa-microphone text-white text-3xl"></i>;
  };

  const getStatusText = () => {
    if (!voiceState.connected) {
      return 'Ready to connect';
    }

    if (voiceState.isListening) {
      return 'Listening...';
    }

    if (voiceState.isSpeaking) {
      return 'Speaking...';
    }

    return 'Connected - Start talking';
  };

  const getInstructionText = () => {
    if (!voiceState.connected) {
      return 'Click to start continuous conversation';
    }

    if (voiceState.isListening) {
      return 'Ask me about my experience or projects';
    }

    if (voiceState.isSpeaking) {
      return 'Sharing my insights with you';
    }

    return 'Just start talking - I\'ll respond automatically';
  };

  const getButtonClasses = () => {
    let baseClasses = "relative w-32 h-32 bg-gradient-to-br from-replit-orange to-red-500 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 focus:outline-none";
    
    if (!voiceState.connected) {
      return baseClasses;
    }

    if (voiceState.isListening) {
      return `${baseClasses} ring-4 ring-replit-teal/30 animate-glow`;
    }

    if (voiceState.isSpeaking) {
      return `${baseClasses} ring-4 ring-replit-orange/30 animate-pulse`;
    }

    return `${baseClasses} ring-4 ring-green-400/30`;
  };

  const formatHistoryMessage = (content: any) => {
    if (Array.isArray(content)) {
      return content.map(item => {
        if (item.type === 'text') {
          return item.text;
        }
        return '';
      }).join(' ');
    }
    return content || '';
  };

  return (
    <section className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 mb-8">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Continuous Voice Conversation</h3>
        <p className="text-gray-600 mb-8">
          Click to start a natural, flowing conversation about my background, experience, and product leadership approach.
        </p>
        
        <div className="relative inline-block mb-6">
          {voiceState.isSpeaking && (
            <div className="absolute inset-0 rounded-full border-4 border-replit-orange animate-pulse-ring opacity-75"></div>
          )}
          {voiceState.isListening && (
            <div className="absolute inset-0 rounded-full border-4 border-replit-teal animate-pulse-ring opacity-50" style={{ animationDelay: '0.5s' }}></div>
          )}
          
          <button 
            className={getButtonClasses()}
            onClick={connect}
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

        {voiceState.connected && (
          <div className="flex justify-center gap-4 mb-6">
            <button 
              onClick={disconnect}
              className="px-4 py-2 bg-red-100 hover:bg-red-200 rounded-lg text-red-700 transition-colors"
            >
              <i className="fas fa-stop mr-2"></i>End Conversation
            </button>
          </div>
        )}
        
        {/* Live Conversation History */}
        {conversationMessages.length > 0 && (
          <div className="mt-8 p-4 bg-gray-50 rounded-lg max-h-64 overflow-y-auto">
            <h4 className="font-semibold text-gray-900 mb-3">Live Conversation</h4>
            <div className="space-y-2 text-left">
              {conversationMessages.map((item, index) => (
                <div key={item.itemId || index} className="flex items-start space-x-2">
                  <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                    item.role === 'user' 
                      ? 'bg-blue-100' 
                      : 'bg-replit-orange'
                  }`}>
                    <i className={`text-xs ${
                      item.role === 'user'
                        ? 'fas fa-user text-blue-600'
                        : 'fas fa-robot text-white'
                    }`}></i>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-800">
                      <span className="font-medium">{item.role === 'user' ? 'You' : 'Nayeem'}:</span> {formatHistoryMessage(item.content)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Instructions for true continuous conversation */}
        <div className="mt-6 p-4 bg-green-50 rounded-lg">
          <h4 className="font-semibold text-green-900 mb-2 flex items-center">
            <i className="fas fa-magic mr-2"></i>
            True Continuous Conversation
          </h4>
          <p className="text-sm text-green-700">
            Once connected, just start talking naturally. I'll automatically detect when you start and stop speaking, 
            respond immediately, then listen again. No button pressing needed - it's like talking to a real person!
          </p>
        </div>
      </div>
    </section>
  );
}