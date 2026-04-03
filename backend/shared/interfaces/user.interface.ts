export interface IUser {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITokenPayload {
  sub: string;
  email: string;
  displayName: string;
}

export interface IAuthTokens {
  accessToken: string;
  refreshToken: string;
}
