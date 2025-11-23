import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule, Router } from "@angular/router";
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
  AbstractControl,
  ValidationErrors,
} from "@angular/forms";
import { AuthService } from "../../services/auth.service";

function passwordMatchValidator(
  control: AbstractControl,
): ValidationErrors | null {
  const password = control.get("password");
  const confirmPassword = control.get("confirmPassword");

  if (!password || !confirmPassword) {
    return null;
  }

  return password.value === confirmPassword.value
    ? null
    : { passwordMismatch: true };
}

@Component({
  selector: "app-signup",
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  template: `
    <div
      class="min-h-[calc(100vh-200px)] bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4"
    >
      <div class="w-full max-w-md">
        <div class="bg-white rounded-2xl shadow-xl p-8">
          <div class="text-center mb-8">
            <div
              class="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center text-white font-bold text-lg mx-auto mb-4"
            >
              L
            </div>
            <h1 class="text-3xl font-bold text-gray-900">Create Account</h1>
            <p class="text-gray-600 mt-2">
              Join us and start your learning journey
            </p>
          </div>

          <div
            *ngIf="errorMessage"
            class="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg"
          >
            <p class="text-red-700 text-sm">{{ errorMessage }}</p>
          </div>

          <form
            [formGroup]="signupForm"
            (ngSubmit)="onSubmit()"
            class="space-y-5"
          >
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >First Name</label
              >
              <input
                type="text"
                formControlName="firstName"
                placeholder="John"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
              <p
                *ngIf="
                  signupForm.get('firstName')?.hasError('required') &&
                  signupForm.get('firstName')?.touched
                "
                class="text-xs text-red-600 mt-1"
              >
                First name is required
              </p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Last Name</label
              >
              <input
                type="text"
                formControlName="lastName"
                placeholder="Doe"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
              <p
                *ngIf="
                  signupForm.get('lastName')?.hasError('required') &&
                  signupForm.get('lastName')?.touched
                "
                class="text-xs text-red-600 mt-1"
              >
                Last name is required
              </p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Email Address</label
              >
              <input
                type="email"
                formControlName="email"
                placeholder="you@example.com"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
              <p
                *ngIf="
                  signupForm.get('email')?.hasError('required') &&
                  signupForm.get('email')?.touched
                "
                class="text-xs text-red-600 mt-1"
              >
                Email is required
              </p>
              <p
                *ngIf="
                  signupForm.get('email')?.hasError('email') &&
                  signupForm.get('email')?.touched
                "
                class="text-xs text-red-600 mt-1"
              >
                Please enter a valid email
              </p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Password</label
              >
              <input
                type="password"
                formControlName="password"
                placeholder="••••••••"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
              <p class="text-xs text-gray-500 mt-1">At least 8 characters</p>
              <p
                *ngIf="
                  signupForm.get('password')?.hasError('required') &&
                  signupForm.get('password')?.touched
                "
                class="text-xs text-red-600 mt-1"
              >
                Password is required
              </p>
              <p
                *ngIf="
                  signupForm.get('password')?.hasError('minlength') &&
                  signupForm.get('password')?.touched
                "
                class="text-xs text-red-600 mt-1"
              >
                Password must be at least 8 characters
              </p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Confirm Password</label
              >
              <input
                type="password"
                formControlName="confirmPassword"
                placeholder="••••••••"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
              <p
                *ngIf="
                  signupForm.get('confirmPassword')?.hasError('required') &&
                  signupForm.get('confirmPassword')?.touched
                "
                class="text-xs text-red-600 mt-1"
              >
                Please confirm your password
              </p>
              <p
                *ngIf="
                  signupForm.hasError('passwordMismatch') &&
                  signupForm.get('confirmPassword')?.touched
                "
                class="text-xs text-red-600 mt-1"
              >
                Passwords do not match
              </p>
            </div>

            <label class="flex items-start gap-2 cursor-pointer">
              <input
                type="checkbox"
                formControlName="termsAccepted"
                class="w-4 h-4 border border-gray-300 rounded focus:ring-blue-500 mt-1"
              />
              <span class="text-sm text-gray-600"
                >I agree to the Terms of Service and Privacy Policy</span
              >
            </label>
            <p
              *ngIf="
                signupForm.get('termsAccepted')?.hasError('required') &&
                signupForm.get('termsAccepted')?.touched
              "
              class="text-xs text-red-600 mt-1"
            >
              You must agree to the terms
            </p>

            <button
              type="submit"
              [disabled]="!signupForm.valid || isLoading"
              class="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ isLoading ? "Creating Account..." : "Create Account" }}
            </button>
          </form>

          <div class="mt-6 text-center">
            <p class="text-gray-600">
              Already have an account?
              <a
                routerLink="/login"
                class="text-blue-600 hover:text-blue-700 font-bold transition-colors"
                >Sign in here</a
              >
            </p>
          </div>
        </div>

        <div class="text-center mt-6 text-gray-600 text-sm">
          <a
            routerLink="/"
            class="hover:text-gray-900 font-medium transition-colors"
            >← Back to Home</a
          >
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
export class SignupComponent {
  signupForm: FormGroup;
  isLoading = false;
  errorMessage = "";

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
  ) {
    this.signupForm = this.fb.group(
      {
        firstName: ["", Validators.required],
        lastName: ["", Validators.required],
        email: ["", [Validators.required, Validators.email]],
        password: ["", [Validators.required, Validators.minLength(8)]],
        confirmPassword: ["", Validators.required],
        termsAccepted: [false, Validators.requiredTrue],
      },
      { validators: passwordMatchValidator },
    );
  }

  onSubmit(): void {
    if (!this.signupForm.valid) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = "";

    const { firstName, lastName, email, password } = this.signupForm.value;

    this.authService.signup(email, password, firstName, lastName).subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(["/student/dashboard"]);
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage =
          error?.message || "Failed to create account. Please try again.";
      },
    });
  }
}
