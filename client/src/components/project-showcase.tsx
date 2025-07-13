import type { ProjectInfo } from '@shared/types';

const projects: ProjectInfo[] = [
  {
    id: 'reston',
    name: 'Reston - Voice AI Therapy',
    description: 'A voice-enabled mental health journal that helps patients frame their thinking between therapy sessions to maximize their time with therapists and cover more ground.',
    url: 'https://reston-nayeemrahman13.replit.app/',
    image: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=300',
    tags: ['Voice AI', 'Mental Health', 'Therapy Prep'],
    problemStatement: 'Patients struggle to cover everything in limited therapy time',
    solution: 'Voice AI that helps organize thoughts before sessions',
    impact: 'Better prepared patients get more value from therapy'
  },
  {
    id: 'ai-support-agent',
    name: 'AI Support Agent',
    description: 'An intelligent customer support agent for Lemonade Insurance that handles complex queries through natural voice conversations, reducing wait times and improving customer satisfaction.',
    url: 'https://regal-voice-ai-agent-nayeemrahman13.replit.app/',
    image: 'https://images.unsplash.com/photo-1553775282-20af80779df7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=300',
    tags: ['Customer Service', 'Voice AI', 'Insurance'],
    problemStatement: 'Long customer service wait times',
    solution: '24/7 intelligent voice support agent',
    impact: '85% faster resolution times'
  }
];

export function ProjectShowcase() {
  return (
    <section className="mb-8">
      <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Featured AI Projects</h3>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div 
            key={project.id}
            className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <img 
              src={project.image}
              alt={`${project.name} project preview`}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-gray-900">{project.name}</h4>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Live
                </span>
              </div>
              <p className="text-gray-600 mb-4">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span 
                    key={tag}
                    className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="space-y-2 mb-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <i className="fas fa-users w-4 mr-2 text-replit-orange"></i>
                  <span>Problem: {project.problemStatement}</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-lightbulb w-4 mr-2 text-replit-teal"></i>
                  <span>Solution: {project.solution}</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-chart-line w-4 mr-2 text-green-600"></i>
                  <span>Impact: {project.impact}</span>
                </div>
              </div>
              
              <a 
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center px-4 py-2 text-white rounded-lg font-medium transition-colors ${
                  project.id === 'reston' 
                    ? 'bg-replit-orange hover:bg-red-600'
                    : 'bg-replit-teal hover:bg-teal-600'
                }`}
              >
                <i className="fas fa-external-link-alt mr-2"></i>
                View Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
