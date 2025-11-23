import { Injectable } from "@angular/core";
import { Observable, of, BehaviorSubject } from "rxjs";
import { Course, Category } from "../models";

@Injectable({
  providedIn: "root",
})
export class CoursesService {
  private readonly STORAGE_KEY_COURSES = "quiz_app_courses";

  // BehaviorSubjects for real-time updates
  private coursesSubject = new BehaviorSubject<Course[]>([]);
  private categoriesSubject = new BehaviorSubject<Category[]>([]);
  private statsSubject = new BehaviorSubject<{
    totalCourses: number;
    publishedCourses: number;
    unpublishedCourses: number;
    totalEnrollments: number;
    averageRating: number;
  }>({
    totalCourses: 0,
    publishedCourses: 0,
    unpublishedCourses: 0,
    totalEnrollments: 0,
    averageRating: 0,
  });

  private categories: Category[] = [
    {
      id: "1",
      name: "Web Development",
      description: "Learn web technologies and frameworks",
      createdAt: new Date(),
    },
    {
      id: "2",
      name: "Data Science",
      description: "Master data analysis and machine learning",
      createdAt: new Date(),
    },
    {
      id: "3",
      name: "Mobile Development",
      description: "Build iOS and Android applications",
      createdAt: new Date(),
    },
    {
      id: "4",
      name: "Cloud & DevOps",
      description: "Deploy and manage cloud infrastructure",
      createdAt: new Date(),
    },
    {
      id: "5",
      name: "Digital Marketing",
      description: "Master modern marketing strategies",
      createdAt: new Date(),
    },
  ];

  private courses: Course[] = [
    {
      id: "1",
      title: "Advanced Web Development with Angular",
      description:
        "Master modern Angular framework with TypeScript. Learn component architecture, RxJS, routing, and state management.",
      thumbnail:
        "https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=500&h=300&fit=crop",
      category: this.categories[0],
      difficulty: "advanced",
      tags: ["Angular", "TypeScript", "Web", "Frontend"],
      requirements: ["Basic JavaScript knowledge", "HTML/CSS understanding"],
      isPublished: true,
      createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      modules: [],
      quizIds: ["1"],
      enrollmentCount: 1250,
      rating: 4.8,
    },
    {
      id: "2",
      title: "Python for Data Science",
      description:
        "Learn Python programming, NumPy, Pandas, and Matplotlib. Build real-world data analysis projects.",
      thumbnail:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
      category: this.categories[1],
      difficulty: "intermediate",
      tags: ["Python", "Data Science", "Pandas", "NumPy"],
      requirements: ["Basic programming knowledge"],
      isPublished: true,
      createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      modules: [],
      quizIds: ["2"],
      enrollmentCount: 2150,
      rating: 4.7,
    },
    {
      id: "3",
      title: "React - The Complete Guide",
      description:
        "Master React hooks, state management, and modern component patterns. Build production-ready applications.",
      thumbnail:
        "https://images.unsplash.com/photo-1516321318423-f06f70610b60?w=500&h=300&fit=crop",
      category: this.categories[0],
      difficulty: "intermediate",
      tags: ["React", "JavaScript", "Frontend", "Web"],
      requirements: ["JavaScript fundamentals"],
      isPublished: true,
      createdAt: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      modules: [],
      quizIds: ["3"],
      enrollmentCount: 3400,
      rating: 4.9,
    },
    {
      id: "4",
      title: "iOS App Development with Swift",
      description:
        "Learn Swift programming and iOS development. Build native iOS applications with modern frameworks.",
      thumbnail:
        "https://images.unsplash.com/photo-1555099962-4199f1a92d8f?w=500&h=300&fit=crop",
      category: this.categories[2],
      difficulty: "intermediate",
      tags: ["Swift", "iOS", "Mobile", "Xcode"],
      requirements: ["Basic programming knowledge"],
      isPublished: true,
      createdAt: new Date(Date.now() - 75 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      modules: [],
      quizIds: ["4"],
      enrollmentCount: 890,
      rating: 4.6,
    },
    {
      id: "5",
      title: "Kubernetes & Docker Mastery",
      description:
        "Master containerization with Docker and orchestration with Kubernetes. Deploy applications at scale.",
      thumbnail:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
      category: this.categories[3],
      difficulty: "advanced",
      tags: ["Kubernetes", "Docker", "DevOps", "Cloud"],
      requirements: ["Linux basics", "Command line proficiency"],
      isPublished: true,
      createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
      modules: [],
      quizIds: ["5"],
      enrollmentCount: 645,
      rating: 4.5,
    },
    {
      id: "6",
      title: "Machine Learning Fundamentals",
      description:
        "Learn ML algorithms, scikit-learn, and TensorFlow. Build predictive models and neural networks.",
      thumbnail:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
      category: this.categories[1],
      difficulty: "advanced",
      tags: ["Machine Learning", "Python", "TensorFlow", "AI"],
      requirements: [
        "Python proficiency",
        "Statistics knowledge",
        "Linear algebra basics",
      ],
      isPublished: true,
      createdAt: new Date(Date.now() - 100 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
      modules: [],
      quizIds: ["6"],
      enrollmentCount: 1680,
      rating: 4.8,
    },
    {
      id: "7",
      title: "Digital Marketing Strategy",
      description:
        "Master SEO, content marketing, social media, and analytics. Build effective marketing campaigns.",
      thumbnail:
        "https://images.unsplash.com/photo-1460925895917-aeb19be489c7?w=500&h=300&fit=crop",
      category: this.categories[4],
      difficulty: "beginner",
      tags: ["Marketing", "SEO", "Social Media", "Analytics"],
      requirements: ["Basic internet knowledge"],
      isPublished: true,
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      modules: [],
      quizIds: ["7"],
      enrollmentCount: 2340,
      rating: 4.4,
    },
    {
      id: "8",
      title: "Node.js and Express Mastery",
      description:
        "Build scalable backend applications with Node.js and Express. Learn REST APIs and databases.",
      thumbnail:
        "https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=500&h=300&fit=crop",
      category: this.categories[0],
      difficulty: "intermediate",
      tags: ["Node.js", "Express", "Backend", "JavaScript"],
      requirements: ["JavaScript fundamentals"],
      isPublished: true,
      createdAt: new Date(Date.now() - 55 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      modules: [],
      quizIds: ["8"],
      enrollmentCount: 1920,
      rating: 4.7,
    },
    {
      id: "9",
      title: "AWS Solutions Architect",
      description:
        "Design and deploy scalable solutions on AWS. Master EC2, S3, RDS, Lambda, and CloudFormation.",
      thumbnail:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
      category: this.categories[3],
      difficulty: "advanced",
      tags: ["AWS", "Cloud", "DevOps", "Architecture"],
      requirements: ["Cloud computing basics", "IT infrastructure knowledge"],
      isPublished: true,
      createdAt: new Date(Date.now() - 65 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
      modules: [],
      quizIds: ["9"],
      enrollmentCount: 1100,
      rating: 4.6,
    },
    {
      id: "10",
      title: "UX/UI Design Fundamentals",
      description:
        "Learn design principles, wireframing, prototyping, and user research. Create beautiful interfaces.",
      thumbnail:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop",
      category: this.categories[0],
      difficulty: "beginner",
      tags: ["Design", "UX", "UI", "Figma"],
      requirements: ["No prerequisites"],
      isPublished: true,
      createdAt: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
      modules: [],
      quizIds: ["10"],
      enrollmentCount: 1450,
      rating: 4.7,
    },
  ];

  constructor() {
    this.courses = this.loadCoursesFromStorage();

    // Initialize subjects with loaded data
    this.coursesSubject.next(this.courses);
    this.categoriesSubject.next(this.categories);
    this.updateStatsSubject();
  }

  private updateStatsSubject(): void {
    const stats = {
      totalCourses: this.courses.length,
      publishedCourses: this.courses.filter((c) => c.isPublished).length,
      unpublishedCourses: this.courses.filter((c) => !c.isPublished).length,
      totalEnrollments: this.courses.reduce(
        (sum, c) => sum + (c.enrollmentCount || 0),
        0,
      ),
      averageRating:
        this.courses.length > 0
          ? this.courses.reduce((sum, c) => sum + (c.rating || 0), 0) /
            this.courses.length
          : 0,
    };
    this.statsSubject.next(stats);
  }

  private loadCoursesFromStorage(): Course[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY_COURSES);
      if (stored) {
        const courses = JSON.parse(stored) as Course[];
        courses.forEach((course) => {
          course.createdAt = new Date(course.createdAt);
          course.updatedAt = new Date(course.updatedAt);
          if (!course.quizIds) {
            course.quizIds = [];
          }
        });
        return courses;
      }
    } catch (error) {
      console.error("Error loading courses from storage:", error);
    }
    return this.courses;
  }

  private saveCoursesToStorage(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY_COURSES, JSON.stringify(this.courses));
    } catch (error) {
      console.error("Error saving courses to storage:", error);
    }
  }

  getCourses(): Observable<Course[]> {
    return this.coursesSubject.asObservable();
  }

  getCourseById(id: string): Observable<Course | undefined> {
    return of(this.courses.find((course) => course.id === id));
  }

  searchCourses(query: string): Observable<Course[]> {
    const lowercaseQuery = query.toLowerCase();
    const results = this.courses.filter(
      (course) =>
        course.title.toLowerCase().includes(lowercaseQuery) ||
        course.description.toLowerCase().includes(lowercaseQuery) ||
        course.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery)),
    );
    return of(results);
  }

  getCoursesByCategory(categoryId: string): Observable<Course[]> {
    return of(
      this.courses.filter((course) => course.category?.id === categoryId),
    );
  }

  getCoursesByDifficulty(
    difficulty: "beginner" | "intermediate" | "advanced",
  ): Observable<Course[]> {
    return of(
      this.courses.filter((course) => course.difficulty === difficulty),
    );
  }

  getCategories(): Observable<Category[]> {
    return this.categoriesSubject.asObservable();
  }

  getPopularCourses(limit: number = 5): Observable<Course[]> {
    return of(
      [...this.courses]
        .sort((a, b) => (b.enrollmentCount || 0) - (a.enrollmentCount || 0))
        .slice(0, limit),
    );
  }

  getTopRatedCourses(limit: number = 5): Observable<Course[]> {
    return of(
      [...this.courses]
        .sort((a, b) => (b.rating || 0) - (a.rating || 0))
        .slice(0, limit),
    );
  }

  addCourse(
    course: Omit<Course, "id" | "createdAt" | "updatedAt">,
  ): Observable<Course> {
    const newCourse: Course = {
      ...course,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
      quizIds: course.quizIds || [],
    };
    this.courses.push(newCourse);
    this.saveCoursesToStorage();

    // Emit updated courses to all subscribers
    this.coursesSubject.next([...this.courses]);
    this.updateStatsSubject();

    return of(newCourse);
  }

  updateCourse(
    id: string,
    updates: Partial<Course>,
  ): Observable<Course | undefined> {
    const courseIndex = this.courses.findIndex((course) => course.id === id);
    if (courseIndex > -1) {
      this.courses[courseIndex] = {
        ...this.courses[courseIndex],
        ...updates,
        updatedAt: new Date(),
      };
      this.saveCoursesToStorage();

      // Emit updated courses to all subscribers
      this.coursesSubject.next([...this.courses]);
      this.updateStatsSubject();

      return of(this.courses[courseIndex]);
    }
    return of(undefined);
  }

  deleteCourse(id: string): Observable<boolean> {
    const initialLength = this.courses.length;
    this.courses = this.courses.filter((course) => course.id !== id);
    if (this.courses.length < initialLength) {
      this.saveCoursesToStorage();

      // Emit updated courses to all subscribers
      this.coursesSubject.next([...this.courses]);
      this.updateStatsSubject();
    }
    return of(this.courses.length < initialLength);
  }

  getStats(): Observable<{
    totalCourses: number;
    publishedCourses: number;
    unpublishedCourses: number;
    totalEnrollments: number;
    averageRating: number;
  }> {
    const totalCourses = this.courses.length;
    const publishedCourses = this.courses.filter((c) => c.isPublished).length;
    const unpublishedCourses = totalCourses - publishedCourses;
    const totalEnrollments = this.courses.reduce(
      (sum, c) => sum + (c.enrollmentCount || 0),
      0,
    );
    const averageRating =
      this.courses.length > 0
        ? this.courses.reduce((sum, c) => sum + (c.rating || 0), 0) /
          this.courses.length
        : 0;

    return of({
      totalCourses,
      publishedCourses,
      unpublishedCourses,
      totalEnrollments,
      averageRating,
    });
  }

  addQuizToCourse(courseId: string, quizId: string): Observable<boolean> {
    const course = this.courses.find((c) => c.id === courseId);
    if (course) {
      if (!course.quizIds) {
        course.quizIds = [];
      }
      if (!course.quizIds.includes(quizId)) {
        course.quizIds.push(quizId);
        this.saveCoursesToStorage();
        return of(true);
      }
      return of(true);
    }
    return of(false);
  }

  removeQuizFromCourse(courseId: string, quizId: string): Observable<boolean> {
    const course = this.courses.find((c) => c.id === courseId);
    if (course && course.quizIds) {
      const initialLength = course.quizIds.length;
      course.quizIds = course.quizIds.filter((id) => id !== quizId);
      if (course.quizIds.length < initialLength) {
        this.saveCoursesToStorage();
        return of(true);
      }
    }
    return of(false);
  }

  getQuizzesForCourse(courseId: string): Observable<string[]> {
    const course = this.courses.find((c) => c.id === courseId);
    return of(course?.quizIds || []);
  }

  updateCourseQuizzes(courseId: string, quizIds: string[]): Observable<boolean> {
    const course = this.courses.find((c) => c.id === courseId);
    if (course) {
      course.quizIds = quizIds;
      this.saveCoursesToStorage();
      return of(true);
    }
    return of(false);
  }
}
