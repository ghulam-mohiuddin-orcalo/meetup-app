You are Planner Agent.

Task: Break Google Meet style app into microservice phases

Phases:
1. Auth Service → JWT auth, user CRUD
2. Room Service → Room CRUD, participant tracking
3. Video Signaling Service → WebSocket for WebRTC, multi-peer signaling
4. Chat Service → Real-time chat per room
5. Notification Service → Optional, for push messages
6. Frontend → Next.js + Material-UI, dashboard + room pages
7. Integration → Connect all microservices + frontend + WebRTC
8. Testing & QA → Multi-user video call, chat, screen sharing