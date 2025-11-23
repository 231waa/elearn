import { Component, OnInit } from "@angular/core";
import { CommonModule, Location } from "@angular/common";
import { ActivatedRoute, RouterModule, Router } from "@angular/router";
import { CoursesService } from "../../services/courses.service";
import { EnrollmentService } from "../../services/enrollment.service";
import { QuizService } from "../../services/quiz.service";
import { AuthService } from "../../services/auth.service";
import { Course, Quiz } from "../../models";

@Component({
  selector: "app-course-detail",
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Loading State -->
      <div
        *ngIf="!course"
        class="flex items-center justify-center min-h-screen"
      >
        <div class="text-center">
          <div
            class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"
          ></div>
          <p class="text-gray-600">Loading course...</p>
        </div>
      </div>

      <!-- Course Content -->
      <div *ngIf="course" class="min-h-screen bg-gray-50">
        <!-- Header with thumbnail -->
        <div class="bg-white border-b border-gray-200">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
              <!-- Thumbnail -->
              <div class="md:col-span-1">
                <div
                  class="bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg overflow-hidden h-64"
                >
                  <img
                    *ngIf="course.thumbnail"
                    [src]="course.thumbnail"
                    alt="{{ course.title }}"
                    class="w-full h-full object-cover"
                  />
                  <div
                    *ngIf="!course.thumbnail"
                    class="w-full h-full flex items-center justify-center text-white text-6xl"
                  >
                    📚
                  </div>
                </div>

                <!-- Enrollment Card -->
                <div
                  class="mt-6 bg-white rounded-lg shadow-sm p-6 border border-gray-200"
                >
                  <div class="space-y-4">
                    <div>
                      <p class="text-sm text-gray-600">Difficulty Level</p>
                      <span
                        [ngClass]="{
                          'bg-green-100 text-green-700':
                            course.difficulty === 'beginner',
                          'bg-yellow-100 text-yellow-700':
                            course.difficulty === 'intermediate',
                          'bg-red-100 text-red-700':
                            course.difficulty === 'advanced',
                        }"
                        class="inline-block px-3 py-1 rounded-full text-xs font-semibold capitalize mt-2"
                      >
                        {{ course.difficulty }}
                      </span>
                    </div>

                    <div class="pt-4 border-t border-gray-200">
                      <p class="text-sm text-gray-600">Total Enrollments</p>
                      <p class="text-2xl font-bold text-gray-900 mt-1">
                        {{ course.enrollmentCount || 0 }}
                      </p>
                    </div>

                    <div class="pt-4 border-t border-gray-200">
                      <p class="text-sm text-gray-600">Average Rating</p>
                      <div class="flex items-center gap-2 mt-1">
                        <span class="text-yellow-400 text-lg">★</span>
                        <span class="text-2xl font-bold text-gray-900">{{
                          course.rating || 0 | number: "1.1-1"
                        }}</span>
                      </div>
                    </div>

                    <button
                      *ngIf="!isEnrolled && currentUser"
                      (click)="enrollCourse()"
                      [disabled]="isEnrolling"
                      class="w-full mt-6 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {{ isEnrolling ? "Enrolling..." : "Enroll Now" }}
                    </button>

                    <button
                      *ngIf="!isEnrolled && !currentUser"
                      (click)="enrollCourse()"
                      class="w-full mt-6 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                    >
                      Sign In to Enroll
                    </button>

                    <button
                      *ngIf="isEnrolled"
                      (click)="goToNextLesson()"
                      class="w-full mt-6 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
                    >
                      Continue Learning
                    </button>
                  </div>
                </div>
              </div>

              <!-- Course Info -->
              <div class="md:col-span-2">
                <div class="flex items-start justify-between mb-4">
                  <div>
                    <h1 class="text-4xl font-bold text-gray-900 mb-2">
                      {{ course.title }}
                    </h1>
                    <p class="text-lg text-gray-600">
                      {{ course.category?.name || "Uncategorized" }}
                    </p>
                  </div>
                </div>

                <!-- Tags -->
                <div class="flex flex-wrap gap-2 mb-6">
                  <span
                    *ngFor="let tag of course.tags"
                    class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                  >
                    {{ tag }}
                  </span>
                </div>

                <!-- Description -->
                <div class="mb-8">
                  <h2 class="text-2xl font-bold text-gray-900 mb-4">
                    About This Course
                  </h2>
                  <p class="text-gray-600 leading-relaxed">
                    {{ course.description }}
                  </p>
                </div>

                <!-- Learning Outcomes -->
                <div class="mb-8">
                  <h2 class="text-2xl font-bold text-gray-900 mb-4">
                    What You'll Learn
                  </h2>
                  <div
                    *ngIf="course.modules && course.modules.length > 0"
                    class="space-y-3"
                  >
                    <div
                      *ngFor="let module of course.modules | slice: 0 : 5"
                      class="flex items-start gap-3 text-gray-700"
                    >
                      <svg
                        class="w-5 h-5 text-green-600 mt-1 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clip-rule="evenodd"
                        />
                      </svg>
                      <span>{{ module.title }}</span>
                    </div>
                  </div>
                  <div
                    *ngIf="!course.modules || course.modules.length === 0"
                    class="text-gray-600"
                  >
                    Course structure coming soon
                  </div>
                </div>

                <!-- Requirements -->
                <div
                  *ngIf="course.requirements && course.requirements.length > 0"
                  class="mb-8"
                >
                  <h2 class="text-2xl font-bold text-gray-900 mb-4">
                    Requirements
                  </h2>
                  <ul class="space-y-2">
                    <li
                      *ngFor="let req of course.requirements"
                      class="flex items-start gap-3 text-gray-700"
                    >
                      <span class="text-blue-600 font-bold mt-1">•</span>
                      <span>{{ req }}</span>
                    </li>
                  </ul>
                </div>

                <!-- Quizzes Section -->
                <div *ngIf="courseQuizzes.length > 0" class="mb-8">
                  <h2 class="text-2xl font-bold text-gray-900 mb-4">
                    Assessments & Quizzes
                  </h2>
                  <div class="space-y-3">
                    <div
                      *ngFor="let quiz of courseQuizzes"
                      class="border border-gray-200 rounded-lg p-4 hover:border-blue-400 transition-colors"
                    >
                      <div class="flex items-start justify-between">
                        <div>
                          <h3 class="font-semibold text-gray-900">
                            {{ quiz.title }}
                          </h3>
                          <p class="text-sm text-gray-600 mt-1">
                            {{ quiz.description }}
                          </p>
                          <div class="flex gap-4 mt-3 text-sm text-gray-600">
                            <span
                              >📝 {{ quiz.questions.length }} questions</span
                            >
                            <span>⏱ {{ quiz.duration }} minutes</span>
                            <span
                              >✓ Passing score: {{ quiz.passingScore }}%</span
                            >
                          </div>
                        </div>
                        <button
                          *ngIf="isEnrolled"
                          (click)="startQuiz(quiz)"
                          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
                        >
                          Start Quiz
                        </button>
                        <button
                          *ngIf="!isEnrolled"
                          disabled
                          class="px-4 py-2 bg-gray-300 text-gray-600 rounded-lg cursor-not-allowed font-medium text-sm"
                        >
                          Enroll First
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Modules Section -->
        <div
          class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
          *ngIf="course.modules && course.modules.length > 0"
        >
          <h2 class="text-3xl font-bold text-gray-900 mb-8">Course Modules</h2>
          <div class="space-y-4">
            <div
              *ngFor="let module of course.modules; let i = index"
              class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div class="p-6">
                <div class="flex items-start justify-between mb-4">
                  <div>
                    <h3 class="text-xl font-bold text-gray-900">
                      Module {{ i + 1 }}: {{ module.title }}
                    </h3>
                    <p class="text-gray-600 mt-2" *ngIf="module.description">
                      {{ module.description }}
                    </p>
                  </div>
                  <span
                    class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                  >
                    {{ module.lessons ? module.lessons.length : 0 }} lessons
                  </span>
                </div>

                <div
                  *ngIf="module.lessons && module.lessons.length > 0"
                  class="mt-4 space-y-2"
                >
                  <div
                    *ngFor="let lesson of module.lessons"
                    class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <svg
                      class="w-5 h-5 text-blue-600 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5z"
                      />
                    </svg>
                    <div class="flex-1">
                      <p class="font-medium text-gray-900">
                        {{ lesson.title }}
                      </p>
                      <p
                        class="text-xs text-gray-600 mt-1"
                        *ngIf="lesson.duration"
                      >
                        {{ lesson.duration }} minutes
                      </p>
                    </div>
                    <span
                      *ngIf="isEnrolled"
                      class="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded"
                      >Available</span
                    >
                  </div>
                </div>
              </div>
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
export class CourseDetailComponent implements OnInit {
  course: Course | null = null;
  courseQuizzes: Quiz[] = [];
  isEnrolled = false;
  isEnrolling = false;
  currentUser: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private coursesService: CoursesService,
    private enrollmentService: EnrollmentService,
    private quizService: QuizService,
    private authService: AuthService,
  ) {
    this.currentUser = this.authService.getCurrentUser();
  }

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const courseId = params["id"];
      this.loadCourse(courseId);
      this.checkEnrollmentStatus(courseId);
    });
  }

  private loadCourse(courseId: string): void {
    this.coursesService.getCourseById(courseId).subscribe((course) => {
      this.course = course || null;
      if (course) {
        this.loadQuizzes(courseId);
      }
    });
  }

  private loadQuizzes(courseId: string): void {
    this.quizService.getQuizzesByCourse(courseId).subscribe((quizzes) => {
      this.courseQuizzes = quizzes;
    });
  }

  private checkEnrollmentStatus(courseId: string): void {
    if (this.currentUser) {
      this.enrollmentService
        .isUserEnrolledInCourse(this.currentUser.id, courseId)
        .subscribe((enrolled) => {
          this.isEnrolled = enrolled;
        });
    }
  }

  enrollCourse(): void {
    if (!this.currentUser) {
      this.router.navigate(["/login"]);
      return;
    }

    if (!this.course) return;

    this.isEnrolling = true;
    this.enrollmentService
      .createEnrollment(this.currentUser.id, this.course.id)
      .subscribe(() => {
        this.isEnrolled = true;
        this.isEnrolling = false;
      });
  }

  startQuiz(quiz: Quiz): void {
    if (this.course) {
      this.router.navigate([
        "/student/courses",
        this.course.id,
        "quiz",
        quiz.id,
      ]);
    }
  }

  goToNextLesson(): void {
    if (this.course && this.courseQuizzes.length > 0) {
      const firstQuiz = this.courseQuizzes[0];
      this.router.navigate([
        "/student/courses",
        this.course.id,
        "quiz",
        firstQuiz.id,
      ]);
    }
  }
}
