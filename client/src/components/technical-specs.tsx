export function TechnicalSpecs() {
  return (
    <section className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Technical Implementation</h3>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <div className="w-12 h-12 bg-replit-orange rounded-lg flex items-center justify-center mx-auto mb-3">
            <i className="fas fa-microphone text-white text-xl"></i>
          </div>
          <h4 className="font-semibold text-gray-900 mb-2">Voice Processing</h4>
          <p className="text-sm text-gray-600">
            OpenAI Agents SDK with real-time speech-to-text and text-to-speech capabilities
          </p>
        </div>
        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <div className="w-12 h-12 bg-replit-teal rounded-lg flex items-center justify-center mx-auto mb-3">
            <i className="fas fa-brain text-white text-xl"></i>
          </div>
          <h4 className="font-semibold text-gray-900 mb-2">AI Architecture</h4>
          <p className="text-sm text-gray-600">
            Custom agentic loop with orchestrator, memory, and specialized tools for project showcase
          </p>
        </div>
        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mx-auto mb-3">
            <i className="fas fa-cloud text-white text-xl"></i>
          </div>
          <h4 className="font-semibold text-gray-900 mb-2">Replit Integration</h4>
          <p className="text-sm text-gray-600">
            Deployed on Replit infrastructure with secure API key handling and low-latency performance
          </p>
        </div>
      </div>
      
      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
          <i className="fas fa-code mr-2 text-replit-orange"></i>
          Built with OpenAI Agents SDK
        </h4>
        <p className="text-sm text-gray-600 mb-3">
          Following the 02-voice workshop structure for consistent voice agent development patterns.
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="px-2 py-1 bg-white rounded text-xs font-mono border">React</span>
          <span className="px-2 py-1 bg-white rounded text-xs font-mono border">OpenAI Agents SDK</span>
          <span className="px-2 py-1 bg-white rounded text-xs font-mono border">WebRTC</span>
          <span className="px-2 py-1 bg-white rounded text-xs font-mono border">TypeScript</span>
          <span className="px-2 py-1 bg-white rounded text-xs font-mono border">Tailwind CSS</span>
          <span className="px-2 py-1 bg-white rounded text-xs font-mono border">Express.js</span>
        </div>
      </div>
    </section>
  );
}
