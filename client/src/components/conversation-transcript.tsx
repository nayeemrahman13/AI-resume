import { useVoiceAgent } from '@/hooks/use-voice-agent';
import { formatDistanceToNow } from 'date-fns';

export function ConversationTranscript() {
  const { conversationHistory, clearHistory, isLoading } = useVoiceAgent();

  const exportConversation = () => {
    const transcript = conversationHistory
      .map(msg => `[${msg.timestamp.toLocaleString()}] ${msg.role}: ${msg.content}`)
      .join('\n\n');
    
    const blob = new Blob([transcript], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nayeem-ai-chief-of-staff-conversation-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <section className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 mb-8">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded mb-4 w-1/3"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-gray-900">Conversation History</h3>
        <div className="flex gap-2">
          {conversationHistory.length > 0 && (
            <>
              <button 
                onClick={exportConversation}
                className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <i className="fas fa-download mr-1"></i>Export
              </button>
              <button 
                onClick={clearHistory}
                className="px-3 py-1 text-sm text-red-600 hover:text-red-800 border border-red-300 rounded-lg hover:bg-red-50 transition-colors"
              >
                <i className="fas fa-trash mr-1"></i>Clear
              </button>
            </>
          )}
        </div>
      </div>
      
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {conversationHistory.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <i className="fas fa-comments text-4xl mb-3 opacity-50"></i>
            <p>Start a conversation to see the transcript here</p>
          </div>
        ) : (
          conversationHistory.map((message) => (
            <div key={message.id} className="flex items-start space-x-3">
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                message.role === 'user' 
                  ? 'bg-blue-100' 
                  : 'bg-replit-orange'
              }`}>
                <i className={`text-sm ${
                  message.role === 'user'
                    ? 'fas fa-user text-blue-600'
                    : 'fas fa-robot text-white'
                }`}></i>
              </div>
              <div className="flex-1">
                <div className={`rounded-lg p-3 ${
                  message.role === 'user'
                    ? 'bg-gray-50'
                    : 'bg-replit-orange/10'
                }`}>
                  <p className="text-gray-800">{message.content}</p>
                  {message.audioUrl && message.role === 'assistant' && (
                    <audio 
                      controls 
                      className="mt-2 w-full h-8"
                      src={message.audioUrl}
                    >
                      Your browser does not support the audio element.
                    </audio>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {formatDistanceToNow(new Date(message.timestamp), { addSuffix: true })}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
