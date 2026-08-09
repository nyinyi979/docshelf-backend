export interface SessionUser {
  id: string;
  username: string;
  email: string;
  role: "admin" | "member";
  active: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest extends LoginRequest {
  username: string;
}
