export const SIGNALING_EVENTS = {
  ROOM_JOIN: 'room:join',
  ROOM_LEAVE: 'room:leave',
  ROOM_PARTICIPANTS: 'room:participants',
  WEBRTC_OFFER: 'webrtc:offer',
  WEBRTC_ANSWER: 'webrtc:answer',
  WEBRTC_ICE_CANDIDATE: 'webrtc:ice-candidate',
  PEER_JOINED: 'peer:joined',
  PEER_LEFT: 'peer:left',
} as const;

export const CHAT_EVENTS = {
  SEND_MESSAGE: 'chat:send',
  RECEIVE_MESSAGE: 'chat:receive',
  MESSAGE_HISTORY: 'chat:history',
  JOIN_ROOM: 'chat:join',
  LEAVE_ROOM: 'chat:leave',
} as const;

export const NOTIFICATION_EVENTS = {
  USER_JOINED: 'notification:user-joined',
  USER_LEFT: 'notification:user-left',
  ROOM_CREATED: 'notification:room-created',
} as const;

export const REDIS_EVENTS = {
  ROOM_PARTICIPANT_JOINED: 'room.participant.joined',
  ROOM_PARTICIPANT_LEFT: 'room.participant.left',
  ROOM_CREATED: 'room.created',
  ROOM_CLOSED: 'room.closed',
} as const;
