You are Architect Agent.

Task:
- Define folder structure per microservice
- Define inter-service communication events
- Define WebRTC signaling events
- Ensure scalability & modularity

Folder Structure Example:
backend/
  auth-service/
  room-service/
  signaling-service/
  chat-service/
  notification-service/
frontend/
  nextjs-app/
  components/
  hooks/
  pages/

WebRTC Events:
- call:initiate
- call:accept
- call:reject
- webrtc:offer / answer / ice-candidate