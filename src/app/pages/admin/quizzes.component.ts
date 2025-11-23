import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { QuizService } from "../../services/quiz.service";
import { CoursesService } from "../../services/courses.service";
import { Quiz, Course } from "../../models";
import { QuizFormModalComponent } from "../../components/quiz-form-modal.component";
import { QuizResultsModalComponent } from "../../components/quiz-results-modal.component";
import { QuestionListModalComponent } from "../../components/question-list-modal.component";

@Component({
  selector: "app-admin-quizzes",
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    QuizFormModalComponent,
    QuizResultsModalComponent,
    QuestionListModalComponent,
  ],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Header -->
      <div class="bg-white border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-3xl font-bold text-gray-900">
                Quizzes Management
              </h1>
              <p class="text-gray-600 mt-2">Create and manage course quizzes</p>
            </div>
            <button
              (click)="openAddQuizDialog()"
              class="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              + Add New Quiz
            </button>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
            <div class="bg-blue-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Total Quizzes</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ stats.totalQuizzes }}
              </p>
            </div>
            <div class="bg-green-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Published</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ stats.publishedQuizzes }}
              </p>
            </div>
            <div class="bg-yellow-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Unpublished</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ stats.unpublishedQuizzes }}
              </p>
            </div>
            <div class="bg-purple-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Total Questions</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ stats.totalQuestions }}
              </p>
            </div>
            <div class="bg-indigo-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Avg Passing Score</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ stats.averagePassingScore | number: "1.0-0" }}%
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Filters -->
        <div class="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
            <!-- Search -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Search
              </label>
              <input
                type="text"
                [(ngModel)]="searchQuery"
                (ngModelChange)="onSearchChange($event)"
                placeholder="Quiz title..."
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
            </div>

            <!-- Course Filter -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Course
              </label>
              <select
                [(ngModel)]="selectedCourse"
                (ngModelChange)="applyFilters()"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              >
                <option value="">All Courses</option>
                <option value="unassigned">Unassigned</option>
                <option *ngFor="let course of courses" [value]="course.id">
                  {{ course.title }}
                </option>
              </select>
            </div>

            <!-- Status Filter -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                [(ngModel)]="selectedStatus"
                (ngModelChange)="applyFilters()"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              >
                <option value="">All Status</option>
                <option value="published">Published</option>
                <option value="unpublished">Unpublished</option>
              </select>
            </div>

            <!-- With Questions Filter -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Questions
              </label>
              <select
                [(ngModel)]="questionFilter"
                (ngModelChange)="applyFilters()"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              >
                <option value="">All</option>
                <option value="with">With Questions</option>
                <option value="without">Without Questions</option>
              </select>
            </div>
          </div>

          <button
            (click)="clearFilters()"
            class="mt-4 px-4 py-2 text-sm font-medium text-gray-600 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
          >
            Clear Filters
          </button>
        </div>

        <!-- Quizzes Table -->
        <div class="bg-white rounded-lg shadow-sm overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Quiz
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Course
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Questions
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Passing Score
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Duration
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Status
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr
                  *ngFor="let quiz of filteredQuizzes"
                  class="hover:bg-gray-50 transition-colors"
                >
                  <!-- Quiz Title -->
                  <td class="px-6 py-4 text-sm">
                    <div>
                      <p class="font-medium text-gray-900">{{ quiz.title }}</p>
                      <p class="text-gray-500 text-xs mt-1">
                        {{ quiz.description || "No description" }}
                      </p>
                    </div>
                  </td>

                  <!-- Course -->
                  <td class="px-6 py-4 text-sm text-gray-600">
                    <span
                      [ngClass]="{
                        'bg-blue-100 text-blue-700': quiz.courseId,
                        'bg-gray-100 text-gray-700': !quiz.courseId,
                      }"
                      class="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                    >
                      {{ getCourseName(quiz.courseId) }}
                    </span>
                  </td>

                  <!-- Questions -->
                  <td class="px-6 py-4 text-sm">
                    <span
                      [ngClass]="{
                        'bg-blue-100 text-blue-700': quiz.questions.length > 0,
                        'bg-gray-100 text-gray-700':
                          quiz.questions.length === 0,
                      }"
                      class="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                    >
                      {{ quiz.questions.length }}
                    </span>
                  </td>

                  <!-- Passing Score -->
                  <td class="px-6 py-4 text-sm text-gray-600">
                    {{ quiz.passingScore }}%
                  </td>

                  <!-- Duration -->
                  <td class="px-6 py-4 text-sm text-gray-600">
                    {{ quiz.duration || "No limit" }} min
                  </td>

                  <!-- Status -->
                  <td class="px-6 py-4 text-sm">
                    <span
                      [ngClass]="{
                        'bg-green-100 text-green-700': quiz.isPublished,
                        'bg-gray-100 text-gray-700': !quiz.isPublished,
                      }"
                      class="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                    >
                      {{ quiz.isPublished ? "Published" : "Unpublished" }}
                    </span>
                  </td>

                  <!-- Actions -->
                  <td class="px-6 py-4 text-sm">
                    <div class="flex items-center gap-2 flex-wrap">
                      <button
                        (click)="manageQuestions(quiz)"
                        class="px-3 py-1.5 text-green-600 bg-green-50 hover:bg-green-100 rounded font-medium transition-colors text-xs whitespace-nowrap"
                        title="Manage questions"
                      >
                        ❓ Questions
                      </button>
                      <button
                        (click)="viewResults(quiz)"
                        class="px-3 py-1.5 text-purple-600 bg-purple-50 hover:bg-purple-100 rounded font-medium transition-colors text-xs"
                        title="View quiz results"
                      >
                        📊 Results
                      </button>
                      <button
                        (click)="editQuiz(quiz)"
                        class="px-3 py-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded font-medium transition-colors text-xs"
                        title="Edit quiz"
                      >
                        ✎ Edit
                      </button>
                      <button
                        (click)="toggleQuizStatus(quiz)"
                        [ngClass]="{
                          'bg-green-100 text-green-700 hover:bg-green-200':
                            !quiz.isPublished,
                          'bg-orange-100 text-orange-700 hover:bg-orange-200':
                            quiz.isPublished,
                        }"
                        class="px-3 py-1.5 rounded font-medium transition-colors text-xs"
                        [title]="
                          quiz.isPublished ? 'Unpublish quiz' : 'Publish quiz'
                        "
                      >
                        {{ quiz.isPublished ? "🔒 Unpublish" : "🔓 Publish" }}
                      </button>
                      <button
                        (click)="deleteQuiz(quiz.id)"
                        class="px-3 py-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded font-medium transition-colors text-xs"
                        title="Delete quiz"
                      >
                        🗑 Delete
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Empty State -->
          <div
            *ngIf="filteredQuizzes.length === 0"
            class="px-6 py-12 text-center"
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
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              ></path>
            </svg>
            <h3 class="mt-4 text-lg font-medium text-gray-900">
              No quizzes found
            </h3>
            <p class="mt-2 text-gray-600">
              Try adjusting your filters or add a new quiz
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Quiz Form Modal -->
    <app-quiz-form-modal
      [isOpen]="showFormModal"
      [editingQuiz]="selectedQuizForEdit"
      (close)="closeFormModal()"
      (submit)="handleFormSubmit($event)"
    ></app-quiz-form-modal>

    <!-- Quiz Results Modal -->
    <app-quiz-results-modal
      [isOpen]="showResultsModal"
      [quiz]="selectedQuizForResults"
      (close)="closeResultsModal()"
    ></app-quiz-results-modal>

    <!-- Question List Modal -->
    <app-question-list-modal
      [isOpen]="showQuestionsModal"
      [quiz]="selectedQuizForQuestions"
      (close)="closeQuestionsModal()"
      (questionAdded)="loadQuizzes()"
      (questionUpdated)="loadQuizzes()"
      (questionDeleted)="loadQuizzes()"
    ></app-question-list-modal>

    <!-- Success Toast -->
    <div
      *ngIf="showSuccessToast"
      class="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 z-40 animate-fade-in"
    >
      <svg
        class="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M5 13l4 4L19 7"
        ></path>
      </svg>
      <span>{{ successMessage }}</span>
    </div>

    <!-- Error Toast -->
    <div
      *ngIf="showErrorToast"
      class="fixed bottom-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 z-40 animate-fade-in"
    >
      <svg
        class="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M6 18L18 6M6 6l12 12"
        ></path>
      </svg>
      <span>{{ errorMessage }}</span>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(1rem);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .animate-fade-in {
        animation: fadeIn 0.3s ease-out;
      }
    `,
  ],
})
export class AdminQuizzesComponent implements OnInit {
  quizzes: Quiz[] = [];
  filteredQuizzes: Quiz[] = [];
  courses: Course[] = [];
  stats = {
    totalQuizzes: 0,
    publishedQuizzes: 0,
    unpublishedQuizzes: 0,
    totalQuestions: 0,
    averagePassingScore: 0,
  };

  searchQuery: string = "";
  selectedStatus: string = "";
  questionFilter: string = "";
  selectedCourse: string = "";

  // Form Modal
  showFormModal = false;
  selectedQuizForEdit: Quiz | null = null;

  // Results Modal
  showResultsModal = false;
  selectedQuizForResults: Quiz | null = null;

  // Questions Modal
  showQuestionsModal = false;
  selectedQuizForQuestions: Quiz | null = null;

  // Toasts
  showSuccessToast = false;
  showErrorToast = false;
  successMessage = "";
  errorMessage = "";

  constructor(
    private quizService: QuizService,
    private coursesService: CoursesService,
  ) {}

  ngOnInit(): void {
    this.loadQuizzes();
    this.loadCourses();
    this.loadStats();
  }

  loadCourses(): void {
    this.coursesService.getCourses().subscribe((courses) => {
      this.courses = courses;
    });
  }

  loadQuizzes(): void {
    this.quizService.getQuizzes().subscribe((quizzes) => {
      this.quizzes = quizzes;
      this.applyFilters();
    });
  }

  loadStats(): void {
    this.quizService.getStats().subscribe((stats) => {
      this.stats = stats;
    });
  }

  onSearchChange(query: string): void {
    this.searchQuery = query;
    this.applyFilters();
  }

  applyFilters(): void {
    let results = [...this.quizzes];

    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      results = results.filter(
        (quiz) =>
          quiz.title.toLowerCase().includes(query) ||
          quiz.description?.toLowerCase().includes(query),
      );
    }

    if (this.selectedStatus) {
      const isPublished = this.selectedStatus === "published";
      results = results.filter((quiz) => quiz.isPublished === isPublished);
    }

    if (this.questionFilter) {
      if (this.questionFilter === "with") {
        results = results.filter((quiz) => quiz.questions.length > 0);
      } else if (this.questionFilter === "without") {
        results = results.filter((quiz) => quiz.questions.length === 0);
      }
    }

    if (this.selectedCourse) {
      if (this.selectedCourse === "unassigned") {
        results = results.filter((quiz) => !quiz.courseId);
      } else {
        results = results.filter(
          (quiz) => quiz.courseId === this.selectedCourse,
        );
      }
    }

    this.filteredQuizzes = results;
  }

  clearFilters(): void {
    this.searchQuery = "";
    this.selectedStatus = "";
    this.questionFilter = "";
    this.selectedCourse = "";
    this.applyFilters();
  }

  getCourseName(courseId?: string): string {
    if (!courseId) return "Unassigned";
    const course = this.courses.find((c) => c.id === courseId);
    return course ? course.title : "Unknown Course";
  }

  openAddQuizDialog(): void {
    this.selectedQuizForEdit = null;
    this.showFormModal = true;
  }

  editQuiz(quiz: Quiz): void {
    this.selectedQuizForEdit = quiz;
    this.showFormModal = true;
  }

  closeFormModal(): void {
    this.showFormModal = false;
    this.selectedQuizForEdit = null;
  }

  viewResults(quiz: Quiz): void {
    this.selectedQuizForResults = quiz;
    this.showResultsModal = true;
  }

  closeResultsModal(): void {
    this.showResultsModal = false;
    this.selectedQuizForResults = null;
  }

  manageQuestions(quiz: Quiz): void {
    this.selectedQuizForQuestions = quiz;
    this.showQuestionsModal = true;
  }

  closeQuestionsModal(): void {
    this.showQuestionsModal = false;
    this.selectedQuizForQuestions = null;
  }

  handleFormSubmit(formData: Partial<Quiz>): void {
    if (this.selectedQuizForEdit) {
      this.quizService
        .updateQuiz(this.selectedQuizForEdit.id, formData)
        .subscribe({
          next: (updatedQuiz) => {
            this.showToast(
              `Quiz "${updatedQuiz?.title}" updated successfully!`,
              "success",
            );
            this.loadQuizzes();
            this.loadStats();
            this.closeFormModal();
          },
          error: () => {
            this.showToast("Failed to update quiz. Please try again.", "error");
          },
        });
    } else {
      const newQuiz = {
        ...formData,
        questions: [],
      } as any;
      this.quizService.addQuiz(newQuiz).subscribe({
        next: (addedQuiz) => {
          this.showToast(
            `Quiz "${addedQuiz.title}" added successfully!`,
            "success",
          );
          this.loadQuizzes();
          this.loadStats();
          this.closeFormModal();
        },
        error: () => {
          this.showToast("Failed to add quiz. Please try again.", "error");
        },
      });
    }
  }

  toggleQuizStatus(quiz: Quiz): void {
    this.quizService
      .updateQuiz(quiz.id, { isPublished: !quiz.isPublished })
      .subscribe({
        next: () => {
          quiz.isPublished = !quiz.isPublished;
          this.showToast(
            `Quiz ${quiz.isPublished ? "published" : "unpublished"} successfully!`,
            "success",
          );
          this.loadStats();
        },
        error: () => {
          this.showToast(
            "Failed to update quiz status. Please try again.",
            "error",
          );
        },
      });
  }

  deleteQuiz(quizId: string): void {
    const quiz = this.quizzes.find((q) => q.id === quizId);
    if (
      confirm(
        `Are you sure you want to delete "${quiz?.title}"? This action cannot be undone.`,
      )
    ) {
      this.quizService.deleteQuiz(quizId).subscribe({
        next: () => {
          this.showToast(
            `Quiz "${quiz?.title}" deleted successfully!`,
            "success",
          );
          this.loadQuizzes();
          this.loadStats();
        },
        error: () => {
          this.showToast("Failed to delete quiz. Please try again.", "error");
        },
      });
    }
  }

  private showToast(message: string, type: "success" | "error"): void {
    if (type === "success") {
      this.successMessage = message;
      this.showSuccessToast = true;
      setTimeout(() => {
        this.showSuccessToast = false;
      }, 3000);
    } else {
      this.errorMessage = message;
      this.showErrorToast = true;
      setTimeout(() => {
        this.showErrorToast = false;
      }, 3000);
    }
  }
}
