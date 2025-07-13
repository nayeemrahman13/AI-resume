# Replit AI Chief of Staff Candidate Showcase

## Overview

This is a voice-enabled AI agent application built as an interactive portfolio for the Replit AI Chief of Staff role. The application serves as a conversational showcase, allowing users to interact with an AI agent that represents Nayeem Rahman's qualifications, experience, and product leadership approach to AI development. The agent focuses on demonstrating product management thinking through two main voice AI projects and features continuous conversation flow for natural interaction.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Full-Stack TypeScript Application
- **Frontend**: React with TypeScript using Vite as the build tool
- **Backend**: Express.js server with TypeScript
- **Database**: PostgreSQL with Drizzle ORM (configured but minimal usage)
- **Voice Processing**: OpenAI APIs for speech-to-text and text-to-speech
- **UI Framework**: shadcn/ui components with Radix UI primitives and Tailwind CSS

### Monorepo Structure
The application follows a monorepo pattern with clear separation:
- `client/` - React frontend application
- `server/` - Express.js backend with API endpoints
- `shared/` - Common types and database schema shared between frontend and backend

## Key Components

### Voice Interface System
- **Voice Recording**: Uses browser MediaRecorder API to capture audio in WebM format
- **Speech Processing**: OpenAI Whisper for transcription and TTS for speech generation
- **Real-time Interaction**: WebRTC-based voice recording with visual feedback
- **Audio Playback**: Custom audio player for AI-generated responses
- **Continuous Conversation**: Automatic listening restart after each response for natural conversation flow
- **Manual Override**: Users can manually control conversation pace or use auto-listen mode

### Conversational AI Agent
- **Agent Persona**: Configured as Nayeem Rahman with complete professional background and resume integration
- **Context Management**: Maintains conversation history for coherent interactions  
- **Professional Experience**: Integrated 5+ years of product management experience at Capital One, Remesh, and Mercor Intelligence
- **Project Integration**: Deep product-focused explanations of Reston (Voice AI Therapy) and AI Support Agent with measurable outcomes
- **Response Generation**: Uses OpenAI GPT-4 and Realtime API for intelligent responses emphasizing quantifiable results and product impact
- **Product Leadership Focus**: Demonstrates product management thinking with specific metrics and achievements from resume

### Frontend Architecture
- **Component-Based**: Modular React components with TypeScript
- **State Management**: React Query for server state, custom hooks for voice state
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Accessibility**: Screen reader friendly with proper ARIA labels

### Backend Services
- **Voice Processing Pipeline**: Audio upload → transcription → AI response → speech synthesis
- **API Endpoints**: RESTful endpoints for voice/text message processing
- **Error Handling**: Comprehensive error management with proper HTTP status codes
- **File Upload**: Multer for handling audio file uploads

## Data Flow

1. **Voice Input**: User speaks into microphone → browser captures audio → sends to server
2. **Processing**: Server transcribes audio → generates AI response → synthesizes speech
3. **Response**: Server returns text response and audio URL → client plays audio and displays text
4. **History**: All interactions stored in memory for conversation context

## External Dependencies

### AI Services
- **OpenAI APIs**: Whisper (speech-to-text), GPT-4 (text generation), TTS (text-to-speech)
- **API Key Management**: Environment variable configuration for secure key handling

### UI/UX Libraries
- **shadcn/ui**: Pre-built component library with consistent design system
- **Radix UI**: Accessible component primitives for complex interactions
- **Tailwind CSS**: Utility-first CSS framework with custom color scheme
- **Lucide React**: Icon library for consistent iconography

### Development Tools
- **Vite**: Fast build tool with hot reload for development
- **TypeScript**: Type safety across the entire application
- **Drizzle**: Type-safe ORM with PostgreSQL integration
- **React Query**: Server state management and caching

## Deployment Strategy

### Replit-Optimized Deployment
- **Single Command Deploy**: `npm run build` creates production-ready bundle
- **Static Asset Serving**: Vite builds client to `dist/public` for Express serving
- **Environment Configuration**: Uses Replit's environment variable system
- **Database Integration**: Configured for Neon PostgreSQL (Replit's recommended database)

### Development Workflow
- **Hot Reload**: Vite development server with instant updates
- **Type Checking**: Continuous TypeScript compilation checking
- **Database Migrations**: Drizzle schema management with push commands
- **Error Overlay**: Replit-specific error handling for better debugging

### Production Considerations
- **Asset Optimization**: Vite handles code splitting and minification
- **API Error Handling**: Graceful degradation when external services fail
- **Memory Management**: In-memory conversation storage (suitable for demo)
- **Performance**: Optimized bundle sizes and lazy loading where appropriate