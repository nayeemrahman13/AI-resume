import profileImage from "@assets/my-notion-face-transparent_1752446271187.png";

export function ProfileHero() {
  return (
    <section className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 mb-8">
      <div className="flex flex-col lg:flex-row items-center gap-8">
        <div className="flex-shrink-0">
          <div className="relative">
            <img 
              src={profileImage}
              alt="Nayeem Rahman Profile" 
              className="w-48 h-48 rounded-full object-cover profile-image border-4 border-white shadow-2xl"
            />
            <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-replit-orange rounded-full flex items-center justify-center border-4 border-white">
              <i className="fas fa-microphone text-white text-lg"></i>
            </div>
          </div>
        </div>
        <div className="flex-1 text-center lg:text-left">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Hi, I'm Nayeem Rahman</h2>
          <p className="text-xl text-gray-600 mb-6">AI Chief of Staff Candidate at Replit</p>
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            I'm an AI strategist and product leader passionate about building voice-enabled AI agents that solve real-world problems. 
            Let's have a conversation about my experience, product leadership approach, and how I can contribute to your team.
          </p>
          <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-replit-orange/10 text-replit-orange">
              <i className="fas fa-brain mr-2"></i>AI Strategy
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-replit-teal/10 text-replit-teal">
              <i className="fas fa-microphone-alt mr-2"></i>Voice AI
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-700">
              <i className="fas fa-users mr-2"></i>Product Leadership
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700">
              <i className="fas fa-code mr-2"></i>Technical Vision
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
