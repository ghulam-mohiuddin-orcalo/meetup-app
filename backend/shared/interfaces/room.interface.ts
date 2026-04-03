export interface IRoom {
  id: string;
  code: string;
  name: string;
  hostId: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IParticipant {
  userId: string;
  displayName: string;
  joinedAt: Date;
  isMuted: boolean;
  isCameraOff: boolean;
}

export interface IRoomWithParticipants extends IRoom {
  participants: IParticipant[];
}
