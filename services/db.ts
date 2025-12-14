
import { Pool } from '@neondatabase/serverless';
import { Video, Tutorial, Topic, User } from '../types';

// ==========================================
// MOCK DATA (Fallback)
// ==========================================
const MOCK_VIDEOS: Video[] = [
  {
    id: 'v1',
    title: 'Learn JavaScript - Full Course for Beginners',
    description: 'This complete 134-part JavaScript course for beginners will teach you everything you need to know to get started with JavaScript.',
    url: 'https://www.youtube.com/watch?v=PkZNo7MFNFg',
    date: '2024-03-15',
    topic: Topic.PROGRAMMING
  },
  {
    id: 'v2',
    title: 'Calculus: Derivatives Explained',
    description: 'A visual approach to understanding derivatives and rates of change.',
    url: 'https://www.youtube.com/watch?v=WUvTyaaNkzM',
    date: '2023-11-12',
    topic: Topic.MATHEMATICS
  },
  {
    id: 'v3',
    title: 'The Physics of Black Holes',
    description: 'Exploring the event horizon and singularity concepts.',
    url: 'https://www.youtube.com/watch?v=Qam5_BibTOA',
    date: '2023-12-05',
    topic: Topic.SCIENCE
  }
];

const MOCK_TUTORIALS: Tutorial[] = [
  { id: 't1', title: 'Python for Data Science', topic: Topic.PROGRAMMING, difficulty: 'Intermediate', duration: '4h 30m', thumbnail: 'https://picsum.photos/400/250?random=1' },
  { id: 't2', title: 'Linear Algebra Fundamentals', topic: Topic.MATHEMATICS, difficulty: 'Advanced', duration: '6h 15m', thumbnail: 'https://picsum.photos/400/250?random=2' },
  { id: 't3', title: 'UI/UX Design Principles', topic: Topic.DESIGN, difficulty: 'Beginner', duration: '2h 45m', thumbnail: 'https://picsum.photos/400/250?random=3' },
  { id: 't4', title: 'Organic Chemistry Basics', topic: Topic.SCIENCE, difficulty: 'Intermediate', duration: '5h 00m', thumbnail: 'https://picsum.photos/400/250?random=4' },
  { id: 't5', title: 'Advanced JavaScript Patterns', topic: Topic.PROGRAMMING, difficulty: 'Advanced', duration: '3h 20m', thumbnail: 'https://picsum.photos/400/250?random=5' },
  { id: 't6', title: 'Introduction to Figma', topic: Topic.DESIGN, difficulty: 'Beginner', duration: '1h 30m', thumbnail: 'https://picsum.photos/400/250?random=6' },
];

// ==========================================
// NEON DB CONFIGURATION
// ==========================================

// NOTE: In a production Next.js app, this should run server-side (API Routes/Server Actions).
// Using this client-side requires the env var to be exposed (e.g., NEXT_PUBLIC_DATABASE_URL),
// which is not recommended for production security.
const connectionString = "postgresql://neondb_owner:npg_XT5JkZ9ugNID@ep-divine-block-ab0glr3c-pooler.eu-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require";

const pool = connectionString ? new Pool({ connectionString }) : null;

// Helper to map DB rows (snake_case) to App types (camelCase)
const mapVideo = (row: any): Video => ({
  id: row.id,
  title: row.title,
  description: row.description,
  url: row.url,
  date: new Date(row.published_date).toISOString(),
  topic: row.topic as Topic,
});

const mapTutorial = (row: any): Tutorial => ({
  id: row.id,
  title: row.title,
  topic: row.topic as Topic,
  difficulty: row.difficulty,
  duration: row.duration,
  thumbnail: row.thumbnail_url,
});

const mapUser = (row: any): User => ({
  id: row.id,
  name: row.name,
  email: row.email,
  isMember: row.is_member,
});

// ==========================================
// SERVICE LAYER
// ==========================================

export const dbService = {
  getLatestVideo: async (): Promise<Video> => {
    if (pool) {
      try {
        const { rows } = await pool.query('SELECT * FROM videos ORDER BY published_date DESC LIMIT 1');
        if (rows.length > 0) return mapVideo(rows[0]);
      } catch (err) {
        console.error("DB Connection Failed, falling back to mock:", err);
      }
    }
    
    // Fallback
    await new Promise(resolve => setTimeout(resolve, 500));
    return [...MOCK_VIDEOS].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
  },

  getAllVideos: async (): Promise<Video[]> => {
    if (pool) {
      try {
        const { rows } = await pool.query('SELECT * FROM videos ORDER BY published_date DESC');
        return rows.map(mapVideo);
      } catch (err) {
        console.error("DB Connection Failed, falling back to mock:", err);
      }
    }

    // Fallback
    await new Promise(resolve => setTimeout(resolve, 500));
    return MOCK_VIDEOS;
  },

  getTutorials: async (topicFilter: Topic = Topic.ALL): Promise<Tutorial[]> => {
    if (pool) {
      try {
        let query = 'SELECT * FROM tutorials';
        const params: any[] = [];
        
        if (topicFilter !== Topic.ALL) {
          query += ' WHERE topic = $1';
          params.push(topicFilter);
        }
        
        const { rows } = await pool.query(query, params);
        return rows.map(mapTutorial);
      } catch (err) {
        console.error("DB Connection Failed, falling back to mock:", err);
      }
    }

    // Fallback
    await new Promise(resolve => setTimeout(resolve, 400));
    if (topicFilter === Topic.ALL) return MOCK_TUTORIALS;
    return MOCK_TUTORIALS.filter(t => t.topic === topicFilter);
  },

  mockLogin: async (email: string): Promise<User> => {
    if (pool) {
      try {
        // In a real app, you would verify the password_hash here.
        // For this demo, we just check if the email exists.
        const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (rows.length > 0) {
          return mapUser(rows[0]);
        }
        // If user doesn't exist in DB, throw or fall through
      } catch (err) {
        console.error("DB Login Failed, falling back to mock:", err);
      }
    }

    // Fallback Mock Logic
    await new Promise(resolve => setTimeout(resolve, 800));
    return {
      id: 'u_' + Math.random().toString(36).substr(2, 9),
      email,
      name: email.split('@')[0],
      isMember: true
    };
  }
};
