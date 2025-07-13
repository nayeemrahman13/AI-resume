import { useVoiceAgent } from '@/hooks/use-voice-agent';

export function VoiceInterface() {
  const { voiceState, toggleVoiceRecording, sendTextMessage } = useVoiceAgent();

  const getVoiceButtonContent = () => {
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
    switch (voiceState.status) {
      case 'listening':
        return 'Listening...';
      case 'processing':
        return 'Processing your question...';
      case 'speaking':
        return 'Speaking...';
      default:
        return 'Ready to chat';
    }
  };

  const getInstructionText = () => {
    switch (voiceState.status) {
      case 'listening':
        return 'Ask me about my experience or vision';
      case 'processing':
        return 'Thinking about your question...';
      case 'speaking':
        return 'Sharing my insights with you';
      default:
        return 'Tap the microphone to start talking';
    }
  };

  const getButtonClasses = () => {
    let baseClasses = "relative w-32 h-32 bg-gradient-to-br from-replit-orange to-red-500 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 focus:outline-none";
    
    switch (voiceState.status) {
      case 'listening':
        return `${baseClasses} ring-4 ring-replit-teal/30 animate-glow`;
      case 'speaking':
        return `${baseClasses} ring-4 ring-replit-orange/30 animate-pulse`;
      default:
        return baseClasses;
    }
  };

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'experience':
        sendTextMessage("Tell me about your experience with AI agent development.");
        break;
      case 'vision':
        sendTextMessage("Tell me about your product leadership approach to AI development.");
        break;
      case 'projects':
        sendTextMessage("Show me your AI projects and explain their impact.");
        break;
    }
  };

  return (
    <section className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 mb-8">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Start Our Conversation</h3>
        <p className="text-gray-600 mb-8">
          Click the button below to begin a voice conversation about my background, experience, and product leadership approach to AI development.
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
            onClick={toggleVoiceRecording}
            disabled={voiceState.status === 'processing' || voiceState.status === 'speaking'}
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
          {voiceState.currentMessage && (
            <p className="text-sm text-blue-600 mt-2 italic">"{voiceState.currentMessage}"</p>
          )}
        </div>
        
        <div className="flex flex-wrap gap-3 justify-center">
          <button 
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700 transition-colors"
            onClick={() => handleQuickAction('experience')}
            disabled={voiceState.status !== 'idle'}
          >
            <i className="fas fa-question-circle mr-2"></i>Ask about my experience
          </button>
          <button 
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700 transition-colors"
            onClick={() => handleQuickAction('vision')}
            disabled={voiceState.status !== 'idle'}
          >
            <i className="fas fa-lightbulb mr-2"></i>Discuss product leadership
          </button>
          <button 
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700 transition-colors"
            onClick={() => handleQuickAction('projects')}
            disabled={voiceState.status !== 'idle'}
          >
            <i className="fas fa-project-diagram mr-2"></i>Show my projects
          </button>
        </div>
      </div>
    </section>
  );
}
