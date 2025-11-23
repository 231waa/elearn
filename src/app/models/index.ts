// User Models
export type UserRole = "admin" | "student" | "instructor";

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  lastLogin?: Date;
  lastLogout?: Date;
}

export interface AuthResponse {
  token: string;
  refreshToken: string;
  user: User;
}

// Course Models
export interface Category {
  id: string;
  name: string;
  description?: string;
  createdAt: Date;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail?: string;
  category: Category;
  difficulty: "beginner" | "intermediate" | "advanced";
  instructor?: User;
  tags: string[];
  requirements?: string[];
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
  modules: Module[];
  quizIds?: string[]; // IDs of quizzes associated with this course
  enrollmentCount?: number;
  rating?: number;
}

export interface Module {
  id: string;
  courseId: string;
  title: string;
  description?: string;
  order: number;
  isPublished: boolean;
  lessons: Lesson[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  description?: string;
  order: number;
  content: LessonContent[];
  duration?: number; // in minutes
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface LessonContent {
  type: "video" | "text" | "attachment" | "link";
  title?: string;
  content: string; // URL or text content
  order: number;
}

// Quiz Models
export interface Quiz {
  id: string;
  courseId?: string;
  moduleId?: string;
  title: string;
  description?: string;
  passingScore: number;
  shuffleQuestions: boolean;
  allowRetake: boolean;
  duration?: number;
  questions: Question[];
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type QuestionType =
  | "single_choice"
  | "multiple_choice"
  | "true_false"
  | "short_answer";

export type QuestionDifficulty = "easy" | "medium" | "hard";

export interface Question {
  id: string;
  quizIds?: string[]; // array of quiz IDs using this question (many-to-many)
  type: QuestionType;
  question: string;
  options?: Option[];
  correctAnswer?: string | string[]; // for short answer or true/false
  explanation?: string;
  hint?: string;
  difficulty?: QuestionDifficulty;
  points?: number; // weight/points for the question
  order: number;
}

export interface Option {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizResult {
  id: string;
  quizId: string;
  userId: string;
  userName: string;
  userEmail: string;
  score: number;
  passingScore: number;
  isPassed: boolean;
  totalQuestions: number;
  correctAnswers: number;
  attemptDate: Date;
  timeTaken?: number; // in seconds
}

// Enrollment Models
export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  enrolledAt: Date;
  completedAt?: Date;
  expiresAt?: Date;
  progress: number;
  status: "active" | "completed" | "expired";
  lessonProgress: LessonProgress[];
}

export interface LessonProgress {
  lessonId: string;
  isCompleted: boolean;
  completedAt?: Date;
  watchedDuration?: number;
  quizScore?: number;
}

// Certificate Models
export interface Certificate {
  id: string;
  userId: string;
  courseId: string;
  templateId: string;
  issuedAt: Date;
  certificateUrl?: string;
  shareableLink?: string;
}

export interface CertificateTemplate {
  id: string;
  name: string;
  backgroundImage?: string;
  dynamicFields: CertificateField[];
}

export interface CertificateField {
  name: string;
  x: number;
  y: number;
  fontSize: number;
  fontFamily: string;
  type: "name" | "date" | "course" | "score";
}

// Notification Models
export interface Notification {
  id: string;
  recipientId: string;
  type: "announcement" | "enrollment" | "completion" | "system";
  title: string;
  message: string;
  isRead: boolean;
  courseId?: string;
  createdAt: Date;
}

// Dashboard Analytics
export interface DashboardStats {
  totalUsers: number;
  totalCourses: number;
  activeEnrollments: number;
  completionRate: number;
}

export interface AnalyticsData {
  signups: ChartDataPoint[];
  courseGrowth: ChartDataPoint[];
  engagement: ChartDataPoint[];
}

export interface ChartDataPoint {
  date: string;
  value: number;
}
