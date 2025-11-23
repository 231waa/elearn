import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CoursesService } from "../../services/courses.service";
import { QuizService } from "../../services/quiz.service";
import { Course, Quiz } from "../../models";
import { CourseFormModalComponent } from "../../components/course-form-modal.component";
import { CourseQuizzesModalComponent } from "../../components/course-quizzes-modal.component";

@Component({
  selector: "app-admin-courses",
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    CourseFormModalComponent,
    CourseQuizzesModalComponent,
  ],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Header -->
      <div class="bg-white border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-3xl font-bold text-gray-900">
                Courses Management
              </h1>
              <p class="text-gray-600 mt-2">
                Manage all courses and their content
              </p>
            </div>
            <button
              (click)="openAddCourseDialog()"
              class="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              + Add New Course
            </button>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
            <div class="bg-blue-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Total Courses</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ stats.totalCourses }}
              </p>
            </div>
            <div class="bg-green-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Published</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ stats.publishedCourses }}
              </p>
            </div>
            <div class="bg-yellow-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Unpublished</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ stats.unpublishedCourses }}
              </p>
            </div>
            <div class="bg-purple-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Total Enrollments</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ stats.totalEnrollments }}
              </p>
            </div>
            <div class="bg-indigo-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Avg Rating</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ stats.averageRating | number: "1.1-1" }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- View Toggle -->
        <div class="flex justify-end mb-6">
          <div
            class="inline-flex bg-white rounded-lg shadow-sm border border-gray-200 p-1"
          >
            <button
              (click)="toggleViewMode('table')"
              [ngClass]="{
                'bg-blue-600 text-white': viewMode === 'table',
                'text-gray-600 hover:text-gray-900': viewMode !== 'table',
              }"
              class="px-4 py-2 rounded font-medium transition-colors text-sm flex items-center gap-2"
              title="Table view"
            >
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M3 6a2 2 0 012-2h14a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2V6zm0 6a2 2 0 012-2h14a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2zm0 6a2 2 0 012-2h14a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2z"
                />
              </svg>
              Table
            </button>
            <button
              (click)="toggleViewMode('list')"
              [ngClass]="{
                'bg-blue-600 text-white': viewMode === 'list',
                'text-gray-600 hover:text-gray-900': viewMode !== 'list',
              }"
              class="px-4 py-2 rounded font-medium transition-colors text-sm flex items-center gap-2"
              title="List view"
            >
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                />
              </svg>
              List
            </button>
          </div>
        </div>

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
                placeholder="Title or description..."
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
            </div>

            <!-- Category Filter -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                [(ngModel)]="selectedCategory"
                (ngModelChange)="applyFilters()"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              >
                <option value="">All Categories</option>
                <option *ngFor="let cat of categories" [value]="cat.id">
                  {{ cat.name }}
                </option>
              </select>
            </div>

            <!-- Difficulty Filter -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Difficulty
              </label>
              <select
                [(ngModel)]="selectedDifficulty"
                (ngModelChange)="applyFilters()"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              >
                <option value="">All Levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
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
          </div>

          <button
            (click)="clearFilters()"
            class="mt-4 px-4 py-2 text-sm font-medium text-gray-600 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
          >
            Clear Filters
          </button>
        </div>

        <!-- Courses Table View -->
        <div
          *ngIf="viewMode === 'table'"
          class="bg-white rounded-lg shadow-sm overflow-hidden"
        >
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Course
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Category
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Difficulty
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Status
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Enrollments
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Rating
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Quizzes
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
                  *ngFor="let course of filteredCourses"
                  class="hover:bg-gray-50 transition-colors"
                >
                  <!-- Course Title -->
                  <td class="px-6 py-4 text-sm">
                    <div class="flex items-center gap-3">
                      <div
                        class="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg overflow-hidden flex-shrink-0"
                      >
                        <img
                          *ngIf="course.thumbnail"
                          [src]="course.thumbnail"
                          alt="{{ course.title }}"
                          class="w-full h-full object-cover"
                        />
                        <div
                          *ngIf="!course.thumbnail"
                          class="w-full h-full flex items-center justify-center text-white text-xs font-semibold"
                        >
                          📚
                        </div>
                      </div>
                      <div>
                        <p class="font-medium text-gray-900">
                          {{ course.title }}
                        </p>
                        <p class="text-gray-500 text-xs">
                          Updated:
                          {{ course.updatedAt | date: "short" }}
                        </p>
                      </div>
                    </div>
                  </td>

                  <!-- Category -->
                  <td class="px-6 py-4 text-sm text-gray-600">
                    {{ course.category?.name || "N/A" }}
                  </td>

                  <!-- Difficulty -->
                  <td class="px-6 py-4 text-sm">
                    <span
                      [ngClass]="{
                        'bg-green-100 text-green-700':
                          course.difficulty === 'beginner',
                        'bg-yellow-100 text-yellow-700':
                          course.difficulty === 'intermediate',
                        'bg-red-100 text-red-700':
                          course.difficulty === 'advanced',
                      }"
                      class="inline-block px-3 py-1 rounded-full text-xs font-semibold capitalize"
                    >
                      {{ course.difficulty }}
                    </span>
                  </td>

                  <!-- Status -->
                  <td class="px-6 py-4 text-sm">
                    <span
                      [ngClass]="{
                        'bg-green-100 text-green-700': course.isPublished,
                        'bg-gray-100 text-gray-700': !course.isPublished,
                      }"
                      class="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                    >
                      {{ course.isPublished ? "Published" : "Unpublished" }}
                    </span>
                  </td>

                  <!-- Enrollments -->
                  <td class="px-6 py-4 text-sm text-gray-600">
                    {{ course.enrollmentCount || 0 }}
                  </td>

                  <!-- Rating -->
                  <td class="px-6 py-4 text-sm">
                    <div class="flex items-center gap-1">
                      <span class="text-yellow-400">★</span>
                      <span class="text-gray-900 font-semibold">
                        {{ course.rating || 0 | number: "1.1-1" }}
                      </span>
                    </div>
                  </td>

                  <!-- Quizzes -->
                  <td class="px-6 py-4 text-sm">
                    <span
                      [ngClass]="{
                        'bg-purple-100 text-purple-700':
                          (course.quizIds?.length || 0) > 0,
                        'bg-gray-100 text-gray-700':
                          (course.quizIds?.length || 0) === 0,
                      }"
                      class="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                    >
                      {{ course.quizIds?.length || 0 }} quiz{{
                        (course.quizIds?.length || 0) !== 1 ? "zes" : ""
                      }}
                    </span>
                  </td>

                  <!-- Actions -->
                  <td class="px-6 py-4 text-sm">
                    <div class="flex items-center gap-2 flex-wrap">
                      <button
                        (click)="manageQuizzes(course)"
                        class="px-3 py-1.5 text-purple-600 bg-purple-50 hover:bg-purple-100 rounded font-medium transition-colors text-xs whitespace-nowrap"
                        title="Manage quizzes for this course"
                      >
                        ❓ Quizzes
                      </button>
                      <button
                        (click)="editCourse(course)"
                        class="px-3 py-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded font-medium transition-colors text-xs"
                        title="Edit course"
                      >
                        ✎ Edit
                      </button>
                      <button
                        (click)="toggleCourseStatus(course)"
                        [ngClass]="{
                          'bg-green-100 text-green-700 hover:bg-green-200':
                            !course.isPublished,
                          'bg-orange-100 text-orange-700 hover:bg-orange-200':
                            course.isPublished,
                        }"
                        class="px-3 py-1.5 rounded font-medium transition-colors text-xs"
                        [title]="
                          course.isPublished
                            ? 'Unpublish course'
                            : 'Publish course'
                        "
                      >
                        {{ course.isPublished ? "🔒 Unpublish" : "🔓 Publish" }}
                      </button>
                      <button
                        (click)="deleteCourse(course.id)"
                        class="px-3 py-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded font-medium transition-colors text-xs"
                        title="Delete course permanently"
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
            *ngIf="filteredCourses.length === 0"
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
                d="M12 6.253v13m0-13C6.5 6.253 2 10.998 2 17s4.5 10.747 10 10.747m0-13c5.5 0 10 4.745 10 10.747M2.257 8.257l5.858 5.858M18.886 18.886l5.858 5.858"
              ></path>
            </svg>
            <h3 class="mt-4 text-lg font-medium text-gray-900">
              No courses found
            </h3>
            <p class="mt-2 text-gray-600">
              Try adjusting your filters or add a new course
            </p>
          </div>
        </div>

        <!-- Courses List View -->
        <div *ngIf="viewMode === 'list'" class="space-y-4">
          <div
            *ngFor="let course of filteredCourses"
            class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow border border-gray-200"
          >
            <div class="p-6">
              <div class="flex flex-col md:flex-row gap-6">
                <!-- Thumbnail -->
                <div class="md:w-48 flex-shrink-0">
                  <div
                    class="w-full h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg overflow-hidden"
                  >
                    <img
                      *ngIf="course.thumbnail"
                      [src]="course.thumbnail"
                      alt="{{ course.title }}"
                      class="w-full h-full object-cover"
                    />
                    <div
                      *ngIf="!course.thumbnail"
                      class="w-full h-full flex items-center justify-center text-white text-3xl"
                    >
                      📚
                    </div>
                  </div>
                </div>

                <!-- Course Info -->
                <div class="flex-1">
                  <div
                    class="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4"
                  >
                    <div>
                      <h3 class="text-xl font-bold text-gray-900">
                        {{ course.title }}
                      </h3>
                      <p class="text-gray-600 text-sm mt-1">
                        {{ course.description }}
                      </p>
                    </div>
                    <div class="flex flex-wrap gap-2">
                      <span
                        [ngClass]="{
                          'bg-green-100 text-green-700':
                            course.difficulty === 'beginner',
                          'bg-yellow-100 text-yellow-700':
                            course.difficulty === 'intermediate',
                          'bg-red-100 text-red-700':
                            course.difficulty === 'advanced',
                        }"
                        class="inline-block px-3 py-1 rounded-full text-xs font-semibold capitalize"
                      >
                        {{ course.difficulty }}
                      </span>
                      <span
                        [ngClass]="{
                          'bg-green-100 text-green-700': course.isPublished,
                          'bg-gray-100 text-gray-700': !course.isPublished,
                        }"
                        class="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                      >
                        {{ course.isPublished ? "Published" : "Unpublished" }}
                      </span>
                    </div>
                  </div>

                  <!-- Metadata -->
                  <div
                    class="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4 pb-4 border-b border-gray-200"
                  >
                    <div>
                      <p class="text-gray-600 text-xs font-medium">Category</p>
                      <p class="text-gray-900 text-sm font-semibold mt-1">
                        {{ course.category?.name || "N/A" }}
                      </p>
                    </div>
                    <div>
                      <p class="text-gray-600 text-xs font-medium">
                        Enrollments
                      </p>
                      <p class="text-gray-900 text-sm font-semibold mt-1">
                        {{ course.enrollmentCount || 0 }}
                      </p>
                    </div>
                    <div>
                      <p class="text-gray-600 text-xs font-medium">Rating</p>
                      <div class="flex items-center gap-1 mt-1">
                        <span class="text-yellow-400">★</span>
                        <span class="text-gray-900 font-semibold">
                          {{ course.rating || 0 | number: "1.1-1" }}
                        </span>
                      </div>
                    </div>
                    <div>
                      <p class="text-gray-600 text-xs font-medium">Quizzes</p>
                      <p class="text-gray-900 text-sm font-semibold mt-1">
                        {{ course.quizIds?.length || 0 }}
                      </p>
                    </div>
                    <div>
                      <p class="text-gray-600 text-xs font-medium">Updated</p>
                      <p class="text-gray-900 text-sm font-semibold mt-1">
                        {{ course.updatedAt | date: "short" }}
                      </p>
                    </div>
                  </div>

                  <!-- Actions -->
                  <div class="flex flex-wrap gap-2">
                    <button
                      (click)="manageQuizzes(course)"
                      class="px-4 py-2 text-purple-600 bg-purple-50 hover:bg-purple-100 rounded font-medium transition-colors text-sm"
                      title="Manage quizzes for this course"
                    >
                      ❓ Quizzes
                    </button>
                    <button
                      (click)="editCourse(course)"
                      class="px-4 py-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded font-medium transition-colors text-sm"
                      title="Edit course"
                    >
                      ✎ Edit
                    </button>
                    <button
                      (click)="toggleCourseStatus(course)"
                      [ngClass]="{
                        'bg-green-100 text-green-700 hover:bg-green-200':
                          !course.isPublished,
                        'bg-orange-100 text-orange-700 hover:bg-orange-200':
                          course.isPublished,
                      }"
                      class="px-4 py-2 rounded font-medium transition-colors text-sm"
                      [title]="
                        course.isPublished
                          ? 'Unpublish course'
                          : 'Publish course'
                      "
                    >
                      {{ course.isPublished ? "🔒 Unpublish" : "🔓 Publish" }}
                    </button>
                    <button
                      (click)="deleteCourse(course.id)"
                      class="px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded font-medium transition-colors text-sm"
                      title="Delete course permanently"
                    >
                      🗑 Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div
            *ngIf="filteredCourses.length === 0"
            class="bg-white rounded-lg shadow-sm px-6 py-12 text-center"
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
              No courses found
            </h3>
            <p class="mt-2 text-gray-600">
              Try adjusting your filters or add a new course
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Course Form Modal -->
    <app-course-form-modal
      [isOpen]="showFormModal"
      [editingCourse]="selectedCourseForEdit"
      (close)="closeFormModal()"
      (submit)="handleFormSubmit($event)"
    ></app-course-form-modal>

    <!-- Course Quizzes Modal -->
    <app-course-quizzes-modal
      [isOpen]="showQuizzesModal"
      [course]="selectedCourseForQuizzes"
      (close)="closeQuizzesModal()"
      (updated)="onQuizzesUpdated()"
    ></app-course-quizzes-modal>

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
export class AdminCoursesComponent implements OnInit {
  courses: Course[] = [];
  filteredCourses: Course[] = [];
  categories: any[] = [];
  quizzes: Quiz[] = [];
  stats = {
    totalCourses: 0,
    publishedCourses: 0,
    unpublishedCourses: 0,
    totalEnrollments: 0,
    averageRating: 0,
  };

  searchQuery: string = "";
  selectedCategory: string = "";
  selectedDifficulty: string = "";
  selectedStatus: string = "";
  viewMode: "list" | "table" = "table";

  // Form Modal
  showFormModal = false;
  selectedCourseForEdit: Course | null = null;

  // Quizzes Modal
  showQuizzesModal = false;
  selectedCourseForQuizzes: Course | null = null;

  // Toasts
  showSuccessToast = false;
  showErrorToast = false;
  successMessage = "";
  errorMessage = "";

  constructor(
    private coursesService: CoursesService,
    private quizService: QuizService,
  ) {}

  ngOnInit(): void {
    this.loadViewMode();
    this.loadCourses();
    this.loadCategories();
    this.loadQuizzes();
    this.loadStats();
  }

  loadQuizzes(): void {
    this.quizService.getQuizzes().subscribe((quizzes) => {
      this.quizzes = quizzes;
    });
  }

  getQuizzesForCourse(courseId: string): Quiz[] {
    return this.quizzes.filter((quiz) => quiz.courseId === courseId);
  }

  loadViewMode(): void {
    const savedViewMode = localStorage.getItem("courseViewMode");
    if (savedViewMode === "list" || savedViewMode === "table") {
      this.viewMode = savedViewMode;
    }
  }

  toggleViewMode(mode: "list" | "table"): void {
    this.viewMode = mode;
    localStorage.setItem("courseViewMode", mode);
  }

  loadCourses(): void {
    this.coursesService.getCourses().subscribe((courses) => {
      this.courses = courses;
      this.applyFilters();
    });
  }

  loadCategories(): void {
    this.coursesService.getCategories().subscribe((categories) => {
      this.categories = categories;
    });
  }

  loadStats(): void {
    this.coursesService.getStats().subscribe((stats) => {
      this.stats = stats;
    });
  }

  onSearchChange(query: string): void {
    this.searchQuery = query;
    this.applyFilters();
  }

  applyFilters(): void {
    let results = [...this.courses];

    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      results = results.filter(
        (course) =>
          course.title.toLowerCase().includes(query) ||
          course.description.toLowerCase().includes(query) ||
          course.tags.some((tag) => tag.toLowerCase().includes(query)),
      );
    }

    if (this.selectedCategory) {
      results = results.filter(
        (course) => course.category?.id === this.selectedCategory,
      );
    }

    if (this.selectedDifficulty) {
      results = results.filter(
        (course) => course.difficulty === this.selectedDifficulty,
      );
    }

    if (this.selectedStatus) {
      const isPublished = this.selectedStatus === "published";
      results = results.filter((course) => course.isPublished === isPublished);
    }

    this.filteredCourses = results;
  }

  clearFilters(): void {
    this.searchQuery = "";
    this.selectedCategory = "";
    this.selectedDifficulty = "";
    this.selectedStatus = "";
    this.applyFilters();
  }

  openAddCourseDialog(): void {
    this.selectedCourseForEdit = null;
    this.showFormModal = true;
  }

  editCourse(course: Course): void {
    this.selectedCourseForEdit = course;
    this.showFormModal = true;
  }

  closeFormModal(): void {
    this.showFormModal = false;
    this.selectedCourseForEdit = null;
  }

  manageQuizzes(course: Course): void {
    this.selectedCourseForQuizzes = course;
    this.showQuizzesModal = true;
  }

  closeQuizzesModal(): void {
    this.showQuizzesModal = false;
    this.selectedCourseForQuizzes = null;
  }

  onQuizzesUpdated(): void {
    this.loadCourses();
    this.loadStats();
  }

  handleFormSubmit(formData: Partial<Course>): void {
    if (this.selectedCourseForEdit) {
      this.coursesService
        .updateCourse(this.selectedCourseForEdit.id, formData)
        .subscribe({
          next: (updatedCourse) => {
            this.showToast(
              `Course "${updatedCourse?.title}" updated successfully!`,
              "success",
            );
            this.loadCourses();
            this.loadStats();
            this.closeFormModal();
          },
          error: () => {
            this.showToast(
              "Failed to update course. Please try again.",
              "error",
            );
          },
        });
    } else {
      const newCourse = {
        ...formData,
        enrollmentCount: 0,
        rating: 0,
        modules: [],
      } as any;
      this.coursesService.addCourse(newCourse).subscribe({
        next: (addedCourse) => {
          this.showToast(
            `Course "${addedCourse.title}" added successfully!`,
            "success",
          );
          this.loadCourses();
          this.loadStats();
          this.closeFormModal();
        },
        error: () => {
          this.showToast("Failed to add course. Please try again.", "error");
        },
      });
    }
  }

  toggleCourseStatus(course: Course): void {
    this.coursesService
      .updateCourse(course.id, { isPublished: !course.isPublished })
      .subscribe({
        next: () => {
          course.isPublished = !course.isPublished;
          this.showToast(
            `Course ${course.isPublished ? "published" : "unpublished"} successfully!`,
            "success",
          );
          this.loadStats();
        },
        error: () => {
          this.showToast(
            "Failed to update course status. Please try again.",
            "error",
          );
        },
      });
  }

  deleteCourse(courseId: string): void {
    const course = this.courses.find((c) => c.id === courseId);
    if (
      confirm(
        `Are you sure you want to delete "${course?.title}"? This action cannot be undone.`,
      )
    ) {
      this.coursesService.deleteCourse(courseId).subscribe({
        next: () => {
          this.showToast(
            `Course "${course?.title}" deleted successfully!`,
            "success",
          );
          this.loadCourses();
          this.loadStats();
        },
        error: () => {
          this.showToast("Failed to delete course. Please try again.", "error");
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
