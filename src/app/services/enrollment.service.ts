import { Injectable } from "@angular/core";
import { Observable, BehaviorSubject } from "rxjs";
import { Enrollment, LessonProgress } from "../models";

@Injectable({
  providedIn: "root",
})
export class EnrollmentService {
  private enrollments: Enrollment[] = [
    {
      id: "enroll-1",
      userId: "2",
      courseId: "1",
      enrolledAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
      progress: 45,
      status: "active",
      lessonProgress: [
        {
          lessonId: "lesson-1",
          isCompleted: true,
          completedAt: new Date(Date.now() - 50 * 24 * 60 * 60 * 1000),
        },
        {
          lessonId: "lesson-2",
          isCompleted: true,
          completedAt: new Date(Date.now() - 48 * 24 * 60 * 60 * 1000),
        },
        { lessonId: "lesson-3", isCompleted: false },
        { lessonId: "lesson-4", isCompleted: false },
        { lessonId: "lesson-5", isCompleted: false },
        { lessonId: "lesson-6", isCompleted: false },
        { lessonId: "lesson-7", isCompleted: false },
        { lessonId: "lesson-8", isCompleted: false },
      ],
    },
    {
      id: "enroll-2",
      userId: "2",
      courseId: "2",
      enrolledAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000),
      progress: 30,
      status: "active",
      lessonProgress: [
        {
          lessonId: "lesson-9",
          isCompleted: true,
          completedAt: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000),
        },
        { lessonId: "lesson-10", isCompleted: false },
        { lessonId: "lesson-11", isCompleted: false },
        { lessonId: "lesson-12", isCompleted: false },
        { lessonId: "lesson-13", isCompleted: false },
        { lessonId: "lesson-14", isCompleted: false },
      ],
    },
    {
      id: "enroll-3",
      userId: "2",
      courseId: "3",
      enrolledAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      progress: 60,
      status: "active",
      lessonProgress: [
        {
          lessonId: "lesson-15",
          isCompleted: true,
          completedAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000),
        },
        {
          lessonId: "lesson-16",
          isCompleted: true,
          completedAt: new Date(Date.now() - 23 * 24 * 60 * 60 * 1000),
        },
        {
          lessonId: "lesson-17",
          isCompleted: true,
          completedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
        },
        { lessonId: "lesson-18", isCompleted: false },
        { lessonId: "lesson-19", isCompleted: false },
      ],
    },
    {
      id: "enroll-4",
      userId: "2",
      courseId: "7",
      enrolledAt: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000),
      completedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      progress: 100,
      status: "completed",
      lessonProgress: [
        {
          lessonId: "lesson-20",
          isCompleted: true,
          completedAt: new Date(Date.now() - 115 * 24 * 60 * 60 * 1000),
        },
        {
          lessonId: "lesson-21",
          isCompleted: true,
          completedAt: new Date(Date.now() - 110 * 24 * 60 * 60 * 1000),
        },
        {
          lessonId: "lesson-22",
          isCompleted: true,
          completedAt: new Date(Date.now() - 100 * 24 * 60 * 60 * 1000),
        },
        {
          lessonId: "lesson-23",
          isCompleted: true,
          completedAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
        },
        {
          lessonId: "lesson-24",
          isCompleted: true,
          completedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        },
      ],
    },
    {
      id: "enroll-5",
      userId: "2",
      courseId: "8",
      enrolledAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
      completedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      progress: 100,
      status: "completed",
      lessonProgress: [
        {
          lessonId: "lesson-25",
          isCompleted: true,
          completedAt: new Date(Date.now() - 85 * 24 * 60 * 60 * 1000),
        },
        {
          lessonId: "lesson-26",
          isCompleted: true,
          completedAt: new Date(Date.now() - 75 * 24 * 60 * 60 * 1000),
        },
        {
          lessonId: "lesson-27",
          isCompleted: true,
          completedAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000),
        },
        {
          lessonId: "lesson-28",
          isCompleted: true,
          completedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
        },
        {
          lessonId: "lesson-29",
          isCompleted: true,
          completedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        },
      ],
    },
  ];

  // BehaviorSubjects for real-time updates
  private enrollmentsSubject = new BehaviorSubject<Enrollment[]>(
    this.enrollments,
  );
  private enrollmentStatsSubject = new BehaviorSubject<{
    totalEnrolled: number;
    inProgress: number;
    completed: number;
    totalProgress: number;
  }>({
    totalEnrolled: 0,
    inProgress: 0,
    completed: 0,
    totalProgress: 0,
  });

  constructor() {
    this.updateEnrollmentStats("");
  }

  private updateEnrollmentStats(userId: string): void {
    const userEnrollments = userId
      ? this.enrollments.filter((e) => e.userId === userId)
      : this.enrollments;
    const totalEnrolled = userEnrollments.length;
    const inProgress = userEnrollments.filter(
      (e) => e.status === "active",
    ).length;
    const completed = userEnrollments.filter(
      (e) => e.status === "completed",
    ).length;
    const totalProgress =
      totalEnrolled > 0
        ? Math.round(
            userEnrollments.reduce((sum, e) => sum + e.progress, 0) /
              totalEnrolled,
          )
        : 0;

    this.enrollmentStatsSubject.next({
      totalEnrolled,
      inProgress,
      completed,
      totalProgress,
    });
  }

  getEnrollmentsByUserId(userId: string): Observable<Enrollment[]> {
    return new Observable((observer) => {
      const userEnrollments = this.enrollments.filter(
        (e) => e.userId === userId,
      );
      observer.next(userEnrollments);
      observer.complete();
    });
  }

  getEnrollmentById(enrollmentId: string): Observable<Enrollment | undefined> {
    return new Observable((observer) => {
      const enrollment = this.enrollments.find((e) => e.id === enrollmentId);
      observer.next(enrollment);
      observer.complete();
    });
  }

  createEnrollment(userId: string, courseId: string): Observable<Enrollment> {
    return new Observable((observer) => {
      const newEnrollment: Enrollment = {
        id: `enroll-${Date.now()}`,
        userId,
        courseId,
        enrolledAt: new Date(),
        progress: 0,
        status: "active",
        lessonProgress: [],
      };
      this.enrollments.push(newEnrollment);
      this.enrollmentsSubject.next([...this.enrollments]);
      this.updateEnrollmentStats(userId);
      observer.next(newEnrollment);
      observer.complete();
    });
  }

  updateEnrollmentProgress(
    enrollmentId: string,
    progress: number,
    lessonId?: string,
  ): Observable<Enrollment | undefined> {
    return new Observable((observer) => {
      const enrollment = this.enrollments.find((e) => e.id === enrollmentId);
      if (!enrollment) {
        observer.next(undefined);
        observer.complete();
        return;
      }

      enrollment.progress = progress;

      if (lessonId) {
        const lessonProgress = enrollment.lessonProgress.find(
          (l) => l.lessonId === lessonId,
        );
        if (lessonProgress) {
          lessonProgress.isCompleted = true;
          lessonProgress.completedAt = new Date();
        } else {
          enrollment.lessonProgress.push({
            lessonId,
            isCompleted: true,
            completedAt: new Date(),
          });
        }
      }

      if (progress >= 100) {
        enrollment.status = "completed";
        enrollment.completedAt = new Date();
      }

      this.enrollmentsSubject.next([...this.enrollments]);
      this.updateEnrollmentStats(enrollment.userId);

      observer.next(enrollment);
      observer.complete();
    });
  }

  completeEnrollment(enrollmentId: string): Observable<Enrollment | undefined> {
    return new Observable((observer) => {
      const enrollment = this.enrollments.find((e) => e.id === enrollmentId);
      if (!enrollment) {
        observer.next(undefined);
        observer.complete();
        return;
      }

      enrollment.progress = 100;
      enrollment.status = "completed";
      enrollment.completedAt = new Date();

      this.enrollmentsSubject.next([...this.enrollments]);
      this.updateEnrollmentStats(enrollment.userId);

      observer.next(enrollment);
      observer.complete();
    });
  }

  getEnrollmentStats(userId: string): Observable<{
    totalEnrolled: number;
    inProgress: number;
    completed: number;
    totalProgress: number;
  }> {
    return new Observable((observer) => {
      const userEnrollments = this.enrollments.filter(
        (e) => e.userId === userId,
      );
      const totalEnrolled = userEnrollments.length;
      const inProgress = userEnrollments.filter(
        (e) => e.status === "active",
      ).length;
      const completed = userEnrollments.filter(
        (e) => e.status === "completed",
      ).length;
      const totalProgress =
        totalEnrolled > 0
          ? Math.round(
              userEnrollments.reduce((sum, e) => sum + e.progress, 0) /
                totalEnrolled,
            )
          : 0;

      observer.next({
        totalEnrolled,
        inProgress,
        completed,
        totalProgress,
      });
      observer.complete();
    });
  }

  getContinueLearningCourses(
    userId: string,
    limit: number = 5,
  ): Observable<Enrollment[]> {
    return new Observable((observer) => {
      const userEnrollments = this.enrollments
        .filter((e) => e.userId === userId && e.status === "active")
        .sort((a, b) => {
          const aLastAccessed =
            a.lessonProgress.length > 0
              ? Math.max(
                  ...a.lessonProgress.map((l) => l.completedAt?.getTime() || 0),
                )
              : 0;
          const bLastAccessed =
            b.lessonProgress.length > 0
              ? Math.max(
                  ...b.lessonProgress.map((l) => l.completedAt?.getTime() || 0),
                )
              : 0;
          return bLastAccessed - aLastAccessed;
        })
        .slice(0, limit);

      observer.next(userEnrollments);
      observer.complete();
    });
  }

  isUserEnrolledInCourse(
    userId: string,
    courseId: string,
  ): Observable<boolean> {
    return new Observable((observer) => {
      const isEnrolled = this.enrollments.some(
        (e) => e.userId === userId && e.courseId === courseId,
      );
      observer.next(isEnrolled);
      observer.complete();
    });
  }

  completeEnrollmentForCourse(
    userId: string,
    courseId: string,
  ): Observable<Enrollment | undefined> {
    return new Observable((observer) => {
      const enrollment = this.enrollments.find(
        (e) => e.userId === userId && e.courseId === courseId,
      );
      if (enrollment) {
        enrollment.progress = 100;
        enrollment.status = "completed";
        enrollment.completedAt = new Date();
        this.enrollmentsSubject.next([...this.enrollments]);
        this.updateEnrollmentStats(userId);
      }
      observer.next(enrollment);
      observer.complete();
    });
  }
}
