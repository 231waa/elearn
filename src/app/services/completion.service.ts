import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { EnrollmentService } from "./enrollment.service";
import { CertificateService } from "./certificate.service";
import { QuizService } from "./quiz.service";
import { CoursesService } from "./courses.service";
import { NotificationService } from "./notification.service";
import { BadgeService } from "./badge.service";
import { Certificate } from "../models";

export interface CourseCompletionEvent {
  userId: string;
  userName: string;
  courseId: string;
  courseName: string;
  completedAt: Date;
  certificateId?: string;
  badgeAwarded: boolean;
  adminNotified: boolean;
}

@Injectable({
  providedIn: "root",
})
export class CompletionService {
  private completionEvents: CourseCompletionEvent[] = [];

  // BehaviorSubjects for real-time updates
  private completionEventsSubject = new BehaviorSubject<
    CourseCompletionEvent[]
  >([]);

  constructor(
    private enrollmentService: EnrollmentService,
    private certificateService: CertificateService,
    private quizService: QuizService,
    private coursesService: CoursesService,
    private notificationService: NotificationService,
    private badgeService: BadgeService,
  ) {}

  // Check if a student has completed all quizzes for a course
  hasCompletedAllQuizzes(
    userId: string,
    courseId: string,
  ): Observable<boolean> {
    return new Observable((observer) => {
      this.coursesService.getCourseById(courseId).subscribe((course) => {
        if (!course || !course.quizIds || course.quizIds.length === 0) {
          observer.next(true);
          observer.complete();
          return;
        }

        let completedCount = 0;
        const totalQuizzes = course.quizIds.length;

        course.quizIds.forEach((quizId) => {
          this.quizService.getQuizResults(quizId).subscribe((results) => {
            const userCompleted = results.some(
              (r) => r.userId === userId && r.isPassed,
            );
            if (userCompleted) {
              completedCount++;
            }

            if (
              completedCount + (totalQuizzes - completedCount) ===
              totalQuizzes
            ) {
              observer.next(completedCount === totalQuizzes);
              observer.complete();
            }
          });
        });
      });
    });
  }

  // Handle course completion (called when all quizzes are done)
  completeCourse(
    userId: string,
    courseId: string,
  ): Observable<CourseCompletionEvent> {
    return new Observable((observer) => {
      Promise.all([
        this.getCourseName(courseId),
        this.getUserName(userId),
      ]).then(([courseName, userName]) => {
        const completionEvent: CourseCompletionEvent = {
          userId,
          userName,
          courseId,
          courseName,
          completedAt: new Date(),
          badgeAwarded: false,
          adminNotified: false,
        };

        // 1. Update enrollment status to completed
        this.enrollmentService
          .completeEnrollmentForCourse(userId, courseId)
          .subscribe(() => {
            // 2. Auto-generate certificate
            this.certificateService
              .addCertificate({
                userId,
                courseId,
                templateId: "template1", // Use default template
              })
              .subscribe((certificate) => {
                completionEvent.certificateId = certificate.id;

                // 3. Award badge
                this.badgeService
                  .awardCourseCompletionBadge(userId, courseId, courseName)
                  .subscribe(() => {
                    completionEvent.badgeAwarded = true;

                    // 4. Send notification to student
                    this.notificationService
                      .createNotification({
                        recipientId: userId,
                        type: "completion",
                        title: "Course Completed! 🎉",
                        message: `Congratulations! You have successfully completed "${courseName}"`,
                        icon: "🎓",
                        courseId,
                      })
                      .subscribe(() => {
                        // 5. Broadcast notification to admins
                        this.notificationService
                          .broadcastCompletionNotification(
                            userName,
                            courseName,
                            courseId,
                          )
                          .subscribe(() => {
                            completionEvent.adminNotified = true;

                            // 6. Store completion event
                            this.completionEvents.push(completionEvent);
                            this.completionEventsSubject.next([
                              ...this.completionEvents,
                            ]);

                            observer.next(completionEvent);
                            observer.complete();
                          });
                      });
                  });
              });
          });
      });
    });
  }

  // Get completion events
  getCompletionEvents(): Observable<CourseCompletionEvent[]> {
    return this.completionEventsSubject.asObservable();
  }

  // Get completion events for a course
  getCourseCompletionEvents(
    courseId: string,
  ): Observable<CourseCompletionEvent[]> {
    return new Observable((observer) => {
      const courseEvents = this.completionEvents.filter(
        (e) => e.courseId === courseId,
      );
      observer.next(courseEvents);
      observer.complete();
    });
  }

  // Get completion events for a user
  getUserCompletionEvents(userId: string): Observable<CourseCompletionEvent[]> {
    return new Observable((observer) => {
      const userEvents = this.completionEvents.filter(
        (e) => e.userId === userId,
      );
      observer.next(userEvents);
      observer.complete();
    });
  }

  // Get course name helper
  private getCourseName(courseId: string): Promise<string> {
    return new Promise((resolve) => {
      this.coursesService.getCourseById(courseId).subscribe((course) => {
        resolve(course?.title || "Unknown Course");
      });
    });
  }

  // Get user name helper
  private getUserName(userId: string): Promise<string> {
    return new Promise((resolve) => {
      // Since we don't have direct user lookup in service, we'll get it from current user
      // In a real app, this would query the users service
      resolve("User"); // Fallback
    });
  }
}
