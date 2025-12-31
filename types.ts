
export type Sentiment = 'positive' | 'neutral' | 'negative';

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnail: string;
  category: string;
  views: number;
}

export interface Feedback {
  id: string;
  userId: string;
  videoId: string;
  rating: 'like' | 'dislike' | 'neutral';
  comment: string;
  timestamp: number;
}

export interface AIInsight {
  videoId: string;
  summary: string;
  sentiment: Sentiment;
  keyPoints: string[];
  actionableInsights: string[];
  lastUpdated: number;
}

export interface AppState {
  currentUser: User | null;
  videos: Video[];
  feedback: Feedback[];
  insights: Record<string, AIInsight>;
}
