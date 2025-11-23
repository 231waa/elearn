import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule, Router } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CoursesService } from "../../services/courses.service";
import { Course, Category } from "../../models";

@Component({
  selector: "app-courses",
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Header Section -->
      <section
        class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12"
      >
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 class="text-3xl md:text-4xl font-bold mb-4">
            Explore Our Courses
          </h1>
          <p class="text-xl text-blue-100">
            Learn from industry experts and advance your skills
          </p>
        </div>
      </section>

      <!-- Main Content -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <!-- Sidebar Filters -->
          <div class="lg:col-span-1">
            <div class="bg-white rounded-lg shadow-sm p-6 sticky top-8">
              <!-- Search -->
              <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-900 mb-2">
                  Search Courses
                </label>
                <input
                  type="text"
                  [(ngModel)]="searchQuery"
                  (ngModelChange)="onSearchChange($event)"
                  placeholder="Type keywords..."
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                />
              </div>

              <!-- Category Filter -->
              <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-900 mb-3">
                  Category
                </label>
                <div class="space-y-2">
                  <button
                    (click)="onCategoryChange(null)"
                    [class.bg-blue-50]="!selectedCategory"
                    [class.text-blue-600]="!selectedCategory"
                    class="w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-gray-100"
                  >
                    All Categories
                  </button>
                  <button
                    *ngFor="let category of categories"
                    (click)="onCategoryChange(category.id)"
                    [class.bg-blue-50]="selectedCategory === category.id"
                    [class.text-blue-600]="selectedCategory === category.id"
                    class="w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-gray-100"
                  >
                    {{ category.name }}
                  </button>
                </div>
              </div>

              <!-- Difficulty Filter -->
              <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-900 mb-3">
                  Difficulty Level
                </label>
                <div class="space-y-2">
                  <button
                    (click)="onDifficultyChange(null)"
                    [class.bg-blue-50]="!selectedDifficulty"
                    [class.text-blue-600]="!selectedDifficulty"
                    class="w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-gray-100"
                  >
                    All Levels
                  </button>
                  <button
                    *ngFor="let level of difficultyLevels"
                    (click)="onDifficultyChange(level)"
                    [class.bg-blue-50]="selectedDifficulty === level"
                    [class.text-blue-600]="selectedDifficulty === level"
                    class="w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-gray-100 capitalize"
                  >
                    {{ level }}
                  </button>
                </div>
              </div>

              <!-- Clear Filters -->
              <button
                (click)="clearFilters()"
                class="w-full px-4 py-2 text-sm font-medium text-gray-600 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          </div>

          <!-- Courses Grid -->
          <div class="lg:col-span-3">
            <!-- Results Info -->
            <div class="mb-6 flex items-center justify-between">
              <p class="text-gray-600">
                Showing
                <span class="font-semibold text-gray-900">{{
                  filteredCourses.length
                }}</span>
                course<span *ngIf="filteredCourses.length !== 1">s</span>
              </p>
              <select
                [(ngModel)]="sortBy"
                (ngModelChange)="onSortChange($event)"
                class="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              >
                <option value="newest">Newest</option>
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="title">By Title (A-Z)</option>
              </select>
            </div>

            <!-- Empty State -->
            <div
              *ngIf="filteredCourses.length === 0"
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
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
              <h3 class="mt-4 text-lg font-medium text-gray-900">
                No courses found
              </h3>
              <p class="mt-2 text-gray-600">
                Try adjusting your filters or search query
              </p>
            </div>

            <!-- Courses Grid -->
            <div
              *ngIf="filteredCourses.length > 0"
              class="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <div
                *ngFor="let course of filteredCourses"
                class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <!-- Thumbnail -->
                <div
                  class="relative h-40 bg-gradient-to-br from-blue-400 to-indigo-600 overflow-hidden"
                >
                  <img
                    [src]="course.thumbnail"
                    [alt]="course.title"
                    class="w-full h-full object-cover"
                    (error)="handleImageError($event)"
                  />
                </div>

                <!-- Content -->
                <div class="p-6">
                  <!-- Category & Difficulty -->
                  <div class="flex items-center justify-between mb-3">
                    <span
                      class="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full"
                    >
                      {{ course.category?.name || "Uncategorized" }}
                    </span>
                    <span
                      [ngClass]="{
                        'bg-green-100 text-green-700':
                          course.difficulty === 'beginner',
                        'bg-yellow-100 text-yellow-700':
                          course.difficulty === 'intermediate',
                        'bg-red-100 text-red-700':
                          course.difficulty === 'advanced',
                      }"
                      class="inline-block px-3 py-1 text-xs font-semibold rounded-full capitalize"
                    >
                      {{ course.difficulty }}
                    </span>
                  </div>

                  <!-- Title -->
                  <h3 class="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                    {{ course.title }}
                  </h3>

                  <!-- Description -->
                  <p class="text-gray-600 text-sm mb-4 line-clamp-2">
                    {{ course.description }}
                  </p>

                  <!-- Stats -->
                  <div
                    class="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-200"
                  >
                    <div>
                      <p class="text-xs text-gray-600">Enrollments</p>
                      <p class="text-lg font-bold text-gray-900">
                        {{ course.enrollmentCount || 0 }}
                      </p>
                    </div>
                    <div>
                      <p class="text-xs text-gray-600">Rating</p>
                      <div class="flex items-center gap-1">
                        <span class="text-lg font-bold text-gray-900">{{
                          course.rating || 0
                        }}</span>
                        <span class="text-yellow-400">★</span>
                      </div>
                    </div>
                  </div>

                  <!-- Tags -->
                  <div
                    *ngIf="course.tags.length > 0"
                    class="flex flex-wrap gap-2 mb-4"
                  >
                    <span
                      *ngFor="let tag of course.tags.slice(0, 2)"
                      class="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                    >
                      {{ tag }}
                    </span>
                    <span
                      *ngIf="course.tags.length > 2"
                      class="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                    >
                      +{{ course.tags.length - 2 }}
                    </span>
                  </div>

                  <!-- Action Button -->
                  <button
                    [routerLink]="['/courses', course.id]"
                    class="w-full px-4 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
                  >
                    View Course
                  </button>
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

      .line-clamp-2 {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
    `,
  ],
})
export class CoursesComponent implements OnInit {
  courses: Course[] = [];
  filteredCourses: Course[] = [];
  categories: Category[] = [];
  difficultyLevels: Array<"beginner" | "intermediate" | "advanced"> = [
    "beginner",
    "intermediate",
    "advanced",
  ];

  searchQuery: string = "";
  selectedCategory: string | null = null;
  selectedDifficulty: "beginner" | "intermediate" | "advanced" | null = null;
  sortBy: string = "newest";

  constructor(
    private coursesService: CoursesService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadCourses();
    this.loadCategories();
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

  onSearchChange(query: string): void {
    this.searchQuery = query;
    this.applyFilters();
  }

  onCategoryChange(categoryId: string | null): void {
    this.selectedCategory = categoryId;
    this.applyFilters();
  }

  onDifficultyChange(
    difficulty: "beginner" | "intermediate" | "advanced" | null,
  ): void {
    this.selectedDifficulty = difficulty;
    this.applyFilters();
  }

  onSortChange(sortBy: string): void {
    this.sortBy = sortBy;
    this.applySorting();
  }

  clearFilters(): void {
    this.searchQuery = "";
    this.selectedCategory = null;
    this.selectedDifficulty = null;
    this.sortBy = "newest";
    this.applyFilters();
  }

  private applyFilters(): void {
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

    this.filteredCourses = results;
    this.applySorting();
  }

  private applySorting(): void {
    const sorted = [...this.filteredCourses];

    switch (this.sortBy) {
      case "popular":
        sorted.sort(
          (a, b) => (b.enrollmentCount || 0) - (a.enrollmentCount || 0),
        );
        break;
      case "rating":
        sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case "title":
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "newest":
      default:
        sorted.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
    }

    this.filteredCourses = sorted;
  }

  handleImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src =
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%23ddd' width='400' height='300'/%3E%3C/svg%3E";
  }
}
