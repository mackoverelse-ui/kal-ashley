
import { Video } from './types';

export const MOCK_VIDEOS: Video[] = [
  {
    id: 'vid_1',
    title: 'Modern UI/UX Trends 2024',
    description: 'A deep dive into the latest design patterns and user interface trends for the upcoming year.',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/ui/800/450',
    category: 'Design',
    views: 1250
  },
  {
    id: 'vid_2',
    title: 'Getting Started with AI APIs',
    description: 'Learn how to integrate LLMs into your applications using high-level SDKs.',
    url: 'https://www.w3schools.com/html/movie.mp4',
    thumbnail: 'https://picsum.photos/seed/ai/800/450',
    category: 'Engineering',
    views: 890
  },
  {
    id: 'vid_3',
    title: 'Sustainable Architecture Today',
    description: 'Exploring how modern cities are integrating green spaces and sustainable materials.',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://picsum.photos/seed/arch/800/450',
    category: 'Architecture',
    views: 450
  }
];

export const STORAGE_KEY = 'vibecheck_data';
