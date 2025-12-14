
export enum Topic {
  ALL = 'All',
  PROGRAMMING = 'Programming',
  MATHEMATICS = 'Mathematics',
  SCIENCE = 'Science',
  DESIGN = 'Design'
}

export interface Video {
  id: string;
  title: string;
  description: string;
  url: string;
  date: string;
  topic: Topic;
}

export interface Tutorial {
  id: string;
  title: string;
  topic: Topic;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  thumbnail: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  isMember: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string) => Promise<void>;
  logout: () => void;
}
