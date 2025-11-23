import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { AuthService } from "../../services/auth.service";
import {
  NotificationService,
  Notification,
} from "../../services/notification.service";
import {
  CompletionService,
  CourseCompletionEvent,
} from "../../services/completion.service";
import { User } from "../../models";

@Component({
  selector: "app-admin-dashboard",
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-3xl md:text-4xl font-bold text-gray-900">
            Admin Dashboard 🎯
          </h1>
          <p class="text-gray-600 mt-2">Manage your LMS platform</p>
        </div>

        <!-- Quick Stats -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <!-- Users Stat -->
          <div
            class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border-l-4 border-blue-600"
          >
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-600 text-sm font-medium">Total Users</p>
                <p class="text-3xl font-bold text-gray-900 mt-2">1,234</p>
                <p class="text-xs text-green-600 mt-2">↑ 12% from last month</p>
              </div>
              <div
                class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center"
              >
                <svg
                  class="w-6 h-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10h.01M11 10h.01M7 10h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          <!-- Courses Stat -->
          <div
            class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border-l-4 border-green-600"
          >
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-600 text-sm font-medium">Total Courses</p>
                <p class="text-3xl font-bold text-gray-900 mt-2">89</p>
                <p class="text-xs text-green-600 mt-2">↑ 5 new this month</p>
              </div>
              <div
                class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center"
              >
                <svg
                  class="w-6 h-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 6.253v13m0-13C6.5 6.253 2 10.998 2 17s4.5 10.747 10 10.747c5.5 0 10-4.998 10-10.747S17.5 6.253 12 6.253z"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          <!-- Active Enrollments -->
          <div
            class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border-l-4 border-purple-600"
          >
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-600 text-sm font-medium">
                  Active Enrollments
                </p>
                <p class="text-3xl font-bold text-gray-900 mt-2">3,456</p>
                <p class="text-xs text-green-600 mt-2">↑ 23% from last month</p>
              </div>
              <div
                class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center"
              >
                <svg
                  class="w-6 h-6 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          <!-- Completion Rate -->
          <div
            class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border-l-4 border-orange-600"
          >
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-600 text-sm font-medium">Completion Rate</p>
                <p class="text-3xl font-bold text-gray-900 mt-2">78%</p>
                <p class="text-xs text-green-600 mt-2">↑ 4% from last month</p>
              </div>
              <div
                class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center"
              >
                <svg
                  class="w-6 h-6 text-orange-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <!-- Management Sections -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <!-- Users Management -->
          <div
            class="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
          >
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-xl font-bold text-gray-900">Users Management</h2>
              <svg
                class="w-6 h-6 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10h.01M11 10h.01M7 10h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                ></path>
              </svg>
            </div>
            <p class="text-gray-600 mb-4">
              Create, edit, delete and manage all users and their roles
            </p>
            <button
              routerLink="/admin/users"
              class="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Manage Users
            </button>
          </div>

          <!-- Courses Management -->
          <div
            class="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
          >
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-xl font-bold text-gray-900">
                Courses Management
              </h2>
              <svg
                class="w-6 h-6 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 6.253v13m0-13C6.5 6.253 2 10.998 2 17s4.5 10.747 10 10.747c5.5 0 10-4.998 10-10.747S17.5 6.253 12 6.253z"
                ></path>
              </svg>
            </div>
            <p class="text-gray-600 mb-4">
              Create, edit, and manage courses with modules and lessons
            </p>
            <button
              routerLink="/admin/courses"
              class="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              Manage Courses
            </button>
          </div>

          <!-- Quizzes Management -->
          <div
            class="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
          >
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-xl font-bold text-gray-900">
                Quizzes Management
              </h2>
              <svg
                class="w-6 h-6 text-purple-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
            </div>
            <p class="text-gray-600 mb-4">
              Create and manage quizzes with various question types
            </p>
            <button
              routerLink="/admin/quizzes"
              class="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
            >
              Manage Quizzes
            </button>
          </div>

          <!-- Certificates Management -->
          <div
            class="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
          >
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-xl font-bold text-gray-900">Certificates</h2>
              <svg
                class="w-6 h-6 text-orange-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12l2 2 4-4m7 4a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
            </div>
            <p class="text-gray-600 mb-4">
              Manage certificate templates and issuance
            </p>
            <button
              routerLink="/admin/certificates"
              class="w-full px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium"
            >
              Manage Certificates
            </button>
          </div>

          <!-- Analytics -->
          <div
            class="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
          >
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-xl font-bold text-gray-900">Analytics</h2>
              <svg
                class="w-6 h-6 text-cyan-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                ></path>
              </svg>
            </div>
            <p class="text-gray-600 mb-4">
              View detailed analytics and reports
            </p>
            <button
              routerLink="/admin/analytics"
              class="w-full px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors font-medium"
            >
              View Analytics
            </button>
          </div>

          <!-- Settings -->
          <div
            class="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
          >
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-xl font-bold text-gray-900">Settings</h2>
              <svg
                class="w-6 h-6 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                ></path>
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                ></path>
              </svg>
            </div>
            <p class="text-gray-600 mb-4">
              Configure platform settings and preferences
            </p>
            <button
              routerLink="/admin/settings"
              class="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
            >
              Go to Settings
            </button>
          </div>
        </div>

        <!-- Course Completions Section -->
        <div
          class="bg-white rounded-xl shadow-sm p-6 mb-8"
          *ngIf="completionEvents.length > 0"
        >
          <h2 class="text-xl font-bold text-gray-900 mb-4">
            Recent Course Completions 🎓
          </h2>
          <div class="space-y-3">
            <div
              *ngFor="let event of completionEvents"
              class="flex items-center gap-4 p-4 border border-green-200 bg-green-50 rounded-lg"
            >
              <div
                class="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0"
              >
                <span class="text-lg">🎉</span>
              </div>
              <div class="flex-1">
                <p class="font-medium text-gray-900">
                  {{ event.userName }} completed "{{ event.courseName }}"
                </p>
                <p class="text-sm text-gray-600">
                  Certificate issued • Badge awarded • Notifications sent
                </p>
              </div>
              <span class="text-xs text-gray-500">{{
                event.completedAt | date: "short"
              }}</span>
            </div>
          </div>
        </div>

        <!-- Admin Notifications Section -->
        <div
          class="bg-white rounded-xl shadow-sm p-6 mb-8"
          *ngIf="adminNotifications.length > 0"
        >
          <h2 class="text-xl font-bold text-gray-900 mb-4">Notifications 🔔</h2>
          <div class="space-y-3">
            <div
              *ngFor="let notification of adminNotifications"
              class="flex items-center gap-4 p-4 border border-gray-200 rounded-lg"
            >
              <div
                class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0"
              >
                <span class="text-lg">{{ notification.icon || "📢" }}</span>
              </div>
              <div class="flex-1">
                <p class="font-medium text-gray-900">
                  {{ notification.title }}
                </p>
                <p class="text-sm text-gray-600">{{ notification.message }}</p>
              </div>
              <span class="text-xs text-gray-500">{{
                notification.createdAt | date: "short"
              }}</span>
            </div>
          </div>
        </div>

        <!-- Recent Activity -->
        <div class="bg-white rounded-xl shadow-sm p-6">
          <h2 class="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
          <div class="space-y-3">
            <div
              class="flex items-center gap-4 p-4 border border-gray-200 rounded-lg"
            >
              <div
                class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0"
              >
                <svg
                  class="w-5 h-5 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                  ></path>
                </svg>
              </div>
              <div class="flex-1">
                <p class="font-medium text-gray-900">New user registered</p>
                <p class="text-sm text-gray-600">
                  John Smith signed up 2 hours ago
                </p>
              </div>
              <span class="text-xs text-gray-500">2h ago</span>
            </div>

            <div
              class="flex items-center gap-4 p-4 border border-gray-200 rounded-lg"
            >
              <div
                class="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0"
              >
                <svg
                  class="w-5 h-5 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  ></path>
                </svg>
              </div>
              <div class="flex-1">
                <p class="font-medium text-gray-900">New course published</p>
                <p class="text-sm text-gray-600">
                  Advanced React Patterns by Admin
                </p>
              </div>
              <span class="text-xs text-gray-500">5h ago</span>
            </div>

            <div
              class="flex items-center gap-4 p-4 border border-gray-200 rounded-lg"
            >
              <div
                class="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0"
              >
                <svg
                  class="w-5 h-5 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
              <div class="flex-1">
                <p class="font-medium text-gray-900">Course completed</p>
                <p class="text-sm text-gray-600">
                  Sarah Johnson completed Web Design Basics
                </p>
              </div>
              <span class="text-xs text-gray-500">1d ago</span>
            </div>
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
export class AdminDashboardComponent implements OnInit {
  currentUser: User | null = null;
  completionEvents: CourseCompletionEvent[] = [];
  adminNotifications: Notification[] = [];

  constructor(
    private authService: AuthService,
    private completionService: CompletionService,
    private notificationService: NotificationService,
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadCompletionEvents();
    this.loadAdminNotifications();
  }

  private loadCompletionEvents(): void {
    this.completionService.getCompletionEvents().subscribe((events) => {
      this.completionEvents = events.slice(0, 5); // Show latest 5
    });
  }

  private loadAdminNotifications(): void {
    this.notificationService
      .getAdminNotifications()
      .subscribe((notifications) => {
        this.adminNotifications = notifications.slice(0, 5); // Show latest 5
      });
  }
}
