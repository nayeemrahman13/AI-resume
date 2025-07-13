import { ProfileHero } from '@/components/profile-hero';
import { VoiceInterface } from '@/components/voice-interface';
import { ContinuousVoiceInterface } from '@/components/continuous-voice-interface';
import { ProjectShowcase } from '@/components/project-showcase';
import { ConversationTranscript } from '@/components/conversation-transcript';
import { TechnicalSpecs } from '@/components/technical-specs';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-replit-orange rounded-lg flex items-center justify-center">
                <i className="fas fa-robot text-white text-sm"></i>
              </div>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">Replit AI Chief of Staff</h1>
                <p className="text-sm text-gray-500">Candidate Showcase</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                <span className="w-2 h-2 mr-1 bg-green-400 rounded-full animate-pulse"></span>
                Online
              </span>
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <i className="fas fa-cog"></i>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProfileHero />
        <ContinuousVoiceInterface />
        <ProjectShowcase />
        <ConversationTranscript />
        <TechnicalSpecs />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-600">
              Built for the Replit AI Chief of Staff role • Showcasing Nayeem Rahman's qualifications
            </p>
            <div className="flex justify-center space-x-6 mt-4">
              <a href="https://github.com/nayeemrahman" className="text-gray-400 hover:text-gray-600 transition-colors">
                <i className="fab fa-github"></i>
              </a>
              <a href="https://linkedin.com/in/nayeemrahman" className="text-gray-400 hover:text-gray-600 transition-colors">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="mailto:nayeem@example.com" className="text-gray-400 hover:text-gray-600 transition-colors">
                <i className="fas fa-envelope"></i>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
