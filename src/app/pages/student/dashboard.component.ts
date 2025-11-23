import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { AuthService } from "../../services/auth.service";
import { CoursesService } from "../../services/courses.service";
import { EnrollmentService } from "../../services/enrollment.service";
import {
  NotificationService,
  Notification,
} from "../../services/notification.service";
import { BadgeService, Badge } from "../../services/badge.service";
import { Enrollment, Course } from "../../models";

@Component({
  selector: "app-student-dashboard",
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 class="text-3xl md:text-4xl font-bold text-gray-900">
          Welcome back, {{ currentUserFirstName }}! 👋
        </h1>
        <p class="text-gray-600 mt-2">Continue your learning journey</p>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <div
            class="bg-white rounded-xl shadow-sm p-6 border-l-4 border-blue-600"
          >
            <p class="text-gray-600 text-sm font-medium">Enrolled Courses</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">
              {{ stats.totalEnrolled }}
            </p>
          </div>

          <div
            class="bg-white rounded-xl shadow-sm p-6 border-l-4 border-green-600"
          >
            <p class="text-gray-600 text-sm font-medium">Completed</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">
              {{ stats.completed }}
            </p>
          </div>

          <div
            class="bg-white rounded-xl shadow-sm p-6 border-l-4 border-purple-600"
          >
            <p class="text-gray-600 text-sm font-medium">In Progress</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">
              {{ stats.inProgress }}
            </p>
          </div>

          <div
            class="bg-white rounded-xl shadow-sm p-6 border-l-4 border-orange-600"
          >
            <p class="text-gray-600 text-sm font-medium">Overall Progress</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">
              {{ stats.totalProgress }}%
            </p>
          </div>
        </div>

        <!-- Notifications Section -->
        <div class="mt-12" *ngIf="notifications.length > 0">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">
            Recent Notifications 🔔
          </h2>
          <div class="space-y-4">
            <div
              *ngFor="let notification of notifications"
              class="bg-white rounded-lg shadow-sm p-6 border-l-4"
              [ngClass]="{
                'border-green-500': notification.type === 'completion',
                'border-blue-500': notification.type === 'announcement',
                'border-purple-500': notification.type === 'badge',
              }"
            >
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <h3 class="font-bold text-gray-900">
                    {{ notification.icon }} {{ notification.title }}
                  </h3>
                  <p class="text-gray-600 mt-1">{{ notification.message }}</p>
                  <p class="text-sm text-gray-400 mt-2">
                    {{ notification.createdAt | date: "short" }}
                  </p>
                </div>
                <button
                  (click)="dismissNotification(notification.id)"
                  class="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Badges Section -->
        <div class="mt-12" *ngIf="badges.length > 0">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">
            Your Achievements 🏆
          </h2>
          <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <div
              *ngFor="let badge of badges"
              class="bg-white rounded-lg shadow-sm p-4 text-center border border-yellow-200 hover:shadow-md transition-shadow"
            >
              <div class="text-4xl mb-2">{{ badge.icon }}</div>
              <p class="font-bold text-sm text-gray-900">{{ badge.name }}</p>
              <p class="text-xs text-gray-600 mt-1">{{ badge.description }}</p>
              <p class="text-xs text-gray-400 mt-2">
                {{ badge.awardedAt | date: "short" }}
              </p>
            </div>
          </div>
        </div>

        <div class="mt-12">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">
            Continue Learning
          </h2>
          <div
            *ngIf="continueLearningCourses.length === 0"
            class="bg-white rounded-lg shadow-sm p-12 text-center"
          >
            <svg
              class="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 6.253v13m0-13C6.5 6.253 2 10.998 2 17s4.5 10.747 10 10.747m0-13c5.5 0 10 4.745 10 10.747M2.257 8.257l5.858 5.858M18.886 18.886l5.858 5.858"
              ></path>
            </svg>
            <h3 class="mt-4 text-lg font-medium text-gray-900">
              No active courses
            </h3>
            <p class="mt-2 text-gray-600">Enroll in a course to get started</p>
            <button
              routerLink="/courses"
              class="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
            >
              Browse Courses
            </button>
          </div>

          <div *ngIf="continueLearningCourses.length > 0" class="space-y-4">
            <div
              *ngFor="let enrollment of continueLearningCourses"
              class="flex gap-4 p-4 border border-gray-200 rounded-lg hover:border-blue-300 bg-white transition-colors"
            >
              <div
                class="flex-shrink-0 w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg overflow-hidden"
              >
                <img
                  *ngIf="getCourseForEnrollment(enrollment)?.thumbnail"
                  [src]="getCourseForEnrollment(enrollment)?.thumbnail"
                  alt="Course thumbnail"
                  class="w-full h-full object-cover"
                />
              </div>
              <div class="flex-1">
                <h3 class="font-bold text-gray-900">
                  {{
                    getCourseForEnrollment(enrollment)?.title || "Loading..."
                  }}
                </h3>
                <p class="text-sm text-gray-600 mt-1">
                  {{ getCompletedLessonsCount(enrollment) }} of
                  {{ enrollment.lessonProgress.length }} lessons completed •
                  {{ enrollment.progress }}% complete
                </p>
                <div class="mt-3 w-full bg-gray-200 rounded-full h-2">
                  <div
                    class="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    [style.width.%]="enrollment.progress"
                  ></div>
                </div>
              </div>
              <button
                class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm whitespace-nowrap"
              >
                Continue
              </button>
            </div>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="mt-12">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">Quick Links</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              routerLink="/courses"
              class="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow border border-gray-200"
            >
              <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-bold text-gray-900">Browse Courses</h3>
                <span class="text-3xl">📚</span>
              </div>
              <p class="text-gray-600">
                Explore new courses and expand your skills
              </p>
            </a>

            <a
              routerLink="/student/achievements"
              class="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow border border-gray-200"
            >
              <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-bold text-gray-900">My Achievements</h3>
                <span class="text-3xl">🏆</span>
              </div>
              <p class="text-gray-600">
                View your certificates, badges, and progress
              </p>
            </a>

            <a
              routerLink="/student/profile"
              class="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow border border-gray-200"
            >
              <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-bold text-gray-900">My Profile</h3>
                <span class="text-3xl">👤</span>
              </div>
              <p class="text-gray-600">
                Update your profile and learning preferences
              </p>
            </a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
})
export class StudentDashboardComponent implements OnInit {
  currentUserFirstName: string = "";
  stats = {
    totalEnrolled: 0,
    completed: 0,
    inProgress: 0,
    totalProgress: 0,
  };
  continueLearningCourses: Enrollment[] = [];
  allCourses: Course[] = [];
  notifications: Notification[] = [];
  badges: Badge[] = [];

  constructor(
    private authService: AuthService,
    private coursesService: CoursesService,
    private enrollmentService: EnrollmentService,
    private notificationService: NotificationService,
    private badgeService: BadgeService,
  ) {}

  ngOnInit(): void {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.currentUserFirstName = currentUser.firstName;
      this.loadEnrollmentData(currentUser.id);
      this.loadCourses();
      this.loadNotifications(currentUser.id);
      this.loadBadges(currentUser.id);
    }
  }

  private loadEnrollmentData(userId: string): void {
    this.enrollmentService.getEnrollmentStats(userId).subscribe((stats) => {
      this.stats = stats;
    });

    this.enrollmentService
      .getContinueLearningCourses(userId, 5)
      .subscribe((enrollments) => {
        this.continueLearningCourses = enrollments;
      });
  }

  private loadCourses(): void {
    this.coursesService.getCourses().subscribe((courses) => {
      this.allCourses = courses;
    });
  }

  private loadNotifications(userId: string): void {
    this.notificationService
      .getStudentNotifications(userId)
      .subscribe((notifications) => {
        this.notifications = notifications.slice(0, 5); // Show latest 5
      });
  }

  private loadBadges(userId: string): void {
    this.badgeService.getUserBadges(userId).subscribe((badges) => {
      this.badges = badges;
    });
  }

  dismissNotification(notificationId: string): void {
    this.notificationService
      .deleteNotification(notificationId)
      .subscribe(() => {
        this.notifications = this.notifications.filter(
          (n) => n.id !== notificationId,
        );
      });
  }

  getCourseForEnrollment(enrollment: Enrollment): Course | undefined {
    return this.allCourses.find((course) => course.id === enrollment.courseId);
  }

  getCompletedLessonsCount(enrollment: Enrollment): number {
    return enrollment.lessonProgress.filter((lesson) => lesson.isCompleted)
      .length;
  }
}
