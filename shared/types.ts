export interface ConversationMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  audioUrl?: string;
}

export interface VoiceState {
  status: 'idle' | 'listening' | 'processing' | 'speaking';
  isRecording: boolean;
  isPlaying: boolean;
  currentMessage?: string;
  error?: string;
}

export interface AgentResponse {
  message: string;
  audioUrl?: string;
  metadata?: {
    projectMentioned?: string;
    topicCategory?: string;
  };
}

export interface ProjectInfo {
  id: string;
  name: string;
  description: string;
  url: string;
  image: string;
  tags: string[];
  problemStatement: string;
  solution: string;
  impact: string;
}
