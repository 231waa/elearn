import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, ActivatedRoute, RouterModule } from "@angular/router";
import { QuizResult } from "../../models";
import { CompletionService } from "../../services/completion.service";
import { AuthService } from "../../services/auth.service";

@Component({
  selector: "app-quiz-results",
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-gray-50 py-8">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Results Card -->
        <div
          *ngIf="result"
          class="bg-white rounded-lg shadow-lg border-4"
          [ngClass]="{
            'border-green-500': result.isPassed,
            'border-red-500': !result.isPassed,
          }"
        >
          <!-- Header -->
          <div
            class="px-8 py-12 text-center"
            [ngClass]="{
              'bg-green-50': result.isPassed,
              'bg-red-50': !result.isPassed,
            }"
          >
            <div class="mb-6">
              <div *ngIf="result.isPassed" class="text-6xl mb-4">🎉</div>
              <div *ngIf="!result.isPassed" class="text-6xl mb-4">📚</div>
            </div>

            <h1
              class="text-4xl font-bold mb-3"
              [ngClass]="{
                'text-green-700': result.isPassed,
                'text-red-700': !result.isPassed,
              }"
            >
              {{ result.isPassed ? "Congratulations!" : "Not Quite There" }}
            </h1>
            <p
              class="text-lg"
              [ngClass]="{
                'text-green-600': result.isPassed,
                'text-red-600': !result.isPassed,
              }"
            >
              {{
                result.isPassed
                  ? "You passed the quiz!"
                  : "You need a higher score to pass"
              }}
            </p>
          </div>

          <!-- Score Display -->
          <div class="px-8 py-8 border-t border-gray-200">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
              <!-- Score -->
              <div class="text-center">
                <p class="text-gray-600 text-sm font-medium mb-2">Your Score</p>
                <div class="text-5xl font-bold text-blue-600">
                  {{ result.score }}%
                </div>
              </div>

              <!-- Passing Score -->
              <div class="text-center">
                <p class="text-gray-600 text-sm font-medium mb-2">
                  Passing Score
                </p>
                <div class="text-5xl font-bold text-gray-900">
                  {{ result.passingScore }}%
                </div>
              </div>

              <!-- Correct Answers -->
              <div class="text-center">
                <p class="text-gray-600 text-sm font-medium mb-2">
                  Correct Answers
                </p>
                <div class="text-5xl font-bold text-green-600">
                  {{ result.correctAnswers }}/{{ result.totalQuestions }}
                </div>
              </div>

              <!-- Status -->
              <div class="text-center">
                <p class="text-gray-600 text-sm font-medium mb-2">Status</p>
                <span
                  [ngClass]="{
                    'bg-green-100 text-green-700': result.isPassed,
                    'bg-red-100 text-red-700': !result.isPassed,
                  }"
                  class="inline-block px-4 py-2 rounded-full font-bold text-lg"
                >
                  {{ result.isPassed ? "✓ PASSED" : "✗ FAILED" }}
                </span>
              </div>
            </div>
          </div>

          <!-- Progress Bar -->
          <div class="px-8 py-6 border-t border-gray-200">
            <div class="flex items-center gap-4">
              <div class="flex-1">
                <div class="bg-gray-200 rounded-full h-4 overflow-hidden">
                  <div
                    class="h-full rounded-full transition-all duration-500"
                    [ngClass]="{
                      'bg-green-500': result.isPassed,
                      'bg-red-500': !result.isPassed,
                    }"
                    [style.width.%]="result.score"
                  ></div>
                </div>
              </div>
              <span class="text-2xl font-bold text-gray-900"
                >{{ result.score }}%</span
              >
            </div>
          </div>

          <!-- Feedback -->
          <div class="px-8 py-6 border-t border-gray-200">
            <h2 class="text-xl font-bold text-gray-900 mb-4">Feedback</h2>
            <div
              [ngClass]="{
                'bg-green-50 border-l-4 border-green-500 text-green-700':
                  result.isPassed,
                'bg-yellow-50 border-l-4 border-yellow-500 text-yellow-700':
                  !result.isPassed,
              }"
              class="p-4 rounded"
            >
              <p class="font-semibold mb-2">
                {{ result.isPassed ? "Great job!" : "Keep practicing!" }}
              </p>
              <p>
                {{
                  result.isPassed
                    ? "You have successfully completed this quiz. Excellent work! You can now proceed to the next module."
                    : "You fell short of the passing score. Review the material and try again. Remember, every attempt is a learning opportunity!"
                }}
              </p>
            </div>
          </div>

          <!-- Completion Toast -->
          <div
            *ngIf="courseCompleted && result.isPassed"
            class="px-8 py-6 border-t border-gray-200 bg-gradient-to-r from-green-50 to-blue-50"
          >
            <div class="flex items-center gap-4">
              <div class="text-4xl">🎓</div>
              <div>
                <h3 class="font-bold text-green-700 text-lg">
                  Course Completed! 🎉
                </h3>
                <p class="text-green-600">
                  You've completed all quizzes for this course! A certificate
                  has been generated and a badge has been awarded.
                </p>
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="px-8 py-8 border-t border-gray-200 flex flex-wrap gap-4">
            <button
              *ngIf="!result.isPassed"
              (click)="retakeQuiz()"
              class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Retake Quiz
            </button>
            <button
              (click)="goToCourse()"
              class="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-semibold"
            >
              Back to Course
            </button>
            <button
              *ngIf="result.isPassed && !courseCompleted"
              (click)="goToNextModule()"
              class="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold ml-auto"
            >
              Continue Learning →
            </button>
            <button
              *ngIf="courseCompleted && result.isPassed"
              (click)="goToDashboard()"
              class="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold ml-auto"
            >
              View Dashboard →
            </button>
          </div>
        </div>

        <!-- Loading State -->
        <div *ngIf="!result" class="text-center">
          <div
            class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"
          ></div>
          <p class="text-gray-600">Loading results...</p>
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
export class QuizResultsComponent implements OnInit {
  result: QuizResult | null = null;
  courseCompleted = false;
  isCheckingCompletion = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private completionService: CompletionService,
    private authService: AuthService,
  ) {}

  ngOnInit(): void {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras?.state) {
      const state = navigation.extras.state as any;
      this.result = state["result"] || null;
    }
    if (!this.result) {
      this.router.navigate(["/student/dashboard"]);
      return;
    }

    // Check for course completion if quiz was passed
    if (this.result.isPassed) {
      this.checkAndHandleCourseCompletion();
    }
  }

  private checkAndHandleCourseCompletion(): void {
    this.isCheckingCompletion = true;
    const courseId = this.route.snapshot.params["courseId"];
    const currentUser = this.authService.getCurrentUser();

    if (!currentUser || !courseId) {
      this.isCheckingCompletion = false;
      return;
    }

    this.completionService
      .hasCompletedAllQuizzes(currentUser.id, courseId)
      .subscribe((allCompleted) => {
        if (allCompleted) {
          // Trigger course completion flow
          this.completionService
            .completeCourse(currentUser.id, courseId)
            .subscribe(() => {
              this.courseCompleted = true;
              this.isCheckingCompletion = false;
            });
        } else {
          this.isCheckingCompletion = false;
        }
      });
  }

  retakeQuiz(): void {
    const courseId = this.route.snapshot.params["courseId"];
    const quizId = this.route.snapshot.params["quizId"];
    this.router.navigate(["/student/courses", courseId, "quiz", quizId]);
  }

  goToCourse(): void {
    const courseId = this.route.snapshot.params["courseId"];
    this.router.navigate(["/student/courses", courseId]);
  }

  goToNextModule(): void {
    this.router.navigate(["/student/dashboard"]);
  }

  goToDashboard(): void {
    this.router.navigate(["/student/dashboard"]);
  }
}
