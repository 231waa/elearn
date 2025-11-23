import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  OnChanges,
  SimpleChanges,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Course, Quiz } from "../models";
import { QuizService } from "../services/quiz.service";
import { CoursesService } from "../services/courses.service";

@Component({
  selector: "app-course-quizzes-modal",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div
      *ngIf="isOpen"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      (click)="onBackdropClick()"
    >
      <div
        class="bg-white rounded-lg shadow-xl max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto"
        (click)="$event.stopPropagation()"
      >
        <!-- Header -->
        <div
          class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between"
        >
          <div>
            <h2 class="text-xl font-bold text-gray-900">
              Manage Quizzes for {{ course?.title }}
            </h2>
            <p class="text-gray-600 text-sm mt-1">
              Add or remove quizzes associated with this course
            </p>
          </div>
          <button
            (click)="onClose()"
            class="text-gray-500 hover:text-gray-700 transition-colors"
            title="Close"
          >
            ✕
          </button>
        </div>

        <!-- Content -->
        <div class="px-6 py-6 space-y-6">
          <!-- Search and Filter -->
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Search Quizzes
              </label>
              <input
                type="text"
                [(ngModel)]="searchQuery"
                placeholder="Search by quiz title..."
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
            </div>

            <!-- Filter by Status -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                [(ngModel)]="statusFilter"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              >
                <option value="">All Quizzes</option>
                <option value="unassigned">Unassigned (No Course)</option>
                <option value="assigned">Assigned to Other Courses</option>
              </select>
            </div>
          </div>

          <!-- Associated Quizzes Section -->
          <div class="border-t border-gray-200 pt-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">
              Associated Quizzes ({{ associatedQuizzes.length }})
            </h3>

            <div
              *ngIf="associatedQuizzes.length === 0"
              class="bg-gray-50 rounded-lg p-6 text-center"
            >
              <p class="text-gray-600">
                No quizzes are currently associated with this course
              </p>
            </div>

            <div *ngIf="associatedQuizzes.length > 0" class="space-y-3">
              <div
                *ngFor="let quiz of associatedQuizzes"
                class="bg-blue-50 rounded-lg p-4 border border-blue-200 flex items-start justify-between gap-4"
              >
                <div class="flex-1 min-w-0">
                  <p class="font-medium text-gray-900">{{ quiz.title }}</p>
                  <p class="text-gray-600 text-sm mt-1">
                    {{ quiz.description || "No description" }}
                  </p>
                  <div class="flex items-center gap-2 mt-2">
                    <span
                      [ngClass]="{
                        'bg-green-100 text-green-700': quiz.isPublished,
                        'bg-gray-100 text-gray-700': !quiz.isPublished,
                      }"
                      class="text-xs px-2 py-0.5 rounded font-medium"
                    >
                      {{ quiz.isPublished ? "Published" : "Unpublished" }}
                    </span>
                    <span
                      class="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded"
                    >
                      {{ quiz.questions?.length || 0 }} questions
                    </span>
                  </div>
                </div>
                <button
                  (click)="removeQuiz(quiz.id)"
                  class="px-3 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded font-medium transition-colors text-sm flex-shrink-0 whitespace-nowrap"
                  title="Remove from course"
                >
                  🗑 Remove
                </button>
              </div>
            </div>
          </div>

          <!-- Available Quizzes Section -->
          <div class="border-t border-gray-200 pt-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">
              Available Quizzes ({{ filteredAvailableQuizzes.length }})
            </h3>

            <div
              *ngIf="filteredAvailableQuizzes.length === 0"
              class="bg-gray-50 rounded-lg p-6 text-center"
            >
              <p class="text-gray-600">No available quizzes to add</p>
            </div>

            <div
              *ngIf="filteredAvailableQuizzes.length > 0"
              class="space-y-3 max-h-96 overflow-y-auto"
            >
              <div
                *ngFor="let quiz of filteredAvailableQuizzes"
                class="bg-white rounded-lg p-4 border border-gray-200 hover:border-blue-300 hover:shadow-sm transition-all flex items-start justify-between gap-4"
              >
                <div class="flex-1 min-w-0">
                  <p class="font-medium text-gray-900">{{ quiz.title }}</p>
                  <p class="text-gray-600 text-sm mt-1">
                    {{ quiz.description || "No description" }}
                  </p>
                  <div class="flex items-center gap-2 mt-2 flex-wrap">
                    <span
                      [ngClass]="{
                        'bg-gray-100 text-gray-700': !quiz.courseId,
                        'bg-orange-100 text-orange-700': quiz.courseId,
                      }"
                      class="text-xs px-2 py-0.5 rounded font-medium"
                    >
                      {{
                        quiz.courseId
                          ? "Assigned to: " + getCourseName(quiz.courseId)
                          : "Unassigned"
                      }}
                    </span>
                    <span
                      [ngClass]="{
                        'bg-green-100 text-green-700': quiz.isPublished,
                        'bg-gray-100 text-gray-700': !quiz.isPublished,
                      }"
                      class="text-xs px-2 py-0.5 rounded font-medium"
                    >
                      {{ quiz.isPublished ? "Published" : "Unpublished" }}
                    </span>
                    <span
                      class="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded"
                    >
                      {{ quiz.questions?.length || 0 }} questions
                    </span>
                  </div>
                </div>
                <button
                  (click)="addQuiz(quiz.id)"
                  class="px-3 py-2 text-green-600 bg-green-50 hover:bg-green-100 rounded font-medium transition-colors text-sm flex-shrink-0 whitespace-nowrap"
                  title="Add to course"
                >
                  ✓ Add
                </button>
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex gap-3 pt-6 border-t border-gray-200">
            <button
              (click)="onClose()"
              class="flex-1 px-4 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class CourseQuizzesModalComponent implements OnInit, OnChanges {
  @Input() isOpen = false;
  @Input() course: Course | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() updated = new EventEmitter<void>();

  allQuizzes: Quiz[] = [];
  associatedQuizzes: Quiz[] = [];
  availableQuizzes: Quiz[] = [];
  filteredAvailableQuizzes: Quiz[] = [];
  searchQuery = "";
  statusFilter = "";
  courses: any[] = [];

  constructor(
    private quizService: QuizService,
    private coursesService: CoursesService,
  ) {}

  ngOnInit(): void {
    this.loadQuizzes();
    this.loadCourses();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["isOpen"]?.currentValue === true && this.course) {
      this.loadAssociatedQuizzes();
      this.updateAvailableQuizzes();
    }
  }

  loadQuizzes(): void {
    this.quizService.getQuizzes().subscribe((quizzes) => {
      this.allQuizzes = quizzes;
      if (this.course) {
        this.loadAssociatedQuizzes();
      }
    });
  }

  loadCourses(): void {
    this.coursesService.getCourses().subscribe((courses) => {
      this.courses = courses;
    });
  }

  loadAssociatedQuizzes(): void {
    if (!this.course) return;

    this.associatedQuizzes = this.allQuizzes.filter((quiz) =>
      this.course?.quizIds?.includes(quiz.id),
    );
    this.updateAvailableQuizzes();
  }

  updateAvailableQuizzes(): void {
    const associatedIds = new Set(this.course?.quizIds || []);
    this.availableQuizzes = this.allQuizzes.filter(
      (quiz) => !associatedIds.has(quiz.id),
    );

    this.applyFilters();
  }

  applyFilters(): void {
    let results = [...this.availableQuizzes];

    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      results = results.filter(
        (quiz) =>
          quiz.title.toLowerCase().includes(query) ||
          quiz.description?.toLowerCase().includes(query),
      );
    }

    if (this.statusFilter === "unassigned") {
      results = results.filter((quiz) => !quiz.courseId);
    } else if (this.statusFilter === "assigned") {
      results = results.filter((quiz) => quiz.courseId);
    }

    this.filteredAvailableQuizzes = results;
  }

  addQuiz(quizId: string): void {
    if (!this.course) return;

    const updatedQuizIds = [...(this.course.quizIds || []), quizId];
    this.coursesService
      .updateCourseQuizzes(this.course.id, updatedQuizIds)
      .subscribe(() => {
        this.quizService
          .updateQuiz(quizId, { courseId: this.course!.id })
          .subscribe(() => {
            this.loadAssociatedQuizzes();
            this.updated.emit();
          });
      });
  }

  removeQuiz(quizId: string): void {
    if (!this.course) return;

    const updatedQuizIds = (this.course.quizIds || []).filter(
      (id) => id !== quizId,
    );
    this.coursesService
      .updateCourseQuizzes(this.course.id, updatedQuizIds)
      .subscribe(() => {
        this.quizService
          .updateQuiz(quizId, { courseId: undefined })
          .subscribe(() => {
            this.loadAssociatedQuizzes();
            this.updated.emit();
          });
      });
  }

  getCourseName(courseId: string): string {
    const course = this.courses.find((c) => c.id === courseId);
    return course ? course.title : "Unknown Course";
  }

  onBackdropClick(): void {
    this.onClose();
  }

  onClose(): void {
    this.close.emit();
  }
}
