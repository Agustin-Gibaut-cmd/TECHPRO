import { Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild, WritableSignal, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthCredentials, FOCUS_DELAY_MS, MIN_NAME_LENGTH, MIN_REGISTER_PASSWORD_LENGTH, passwordsMatchValidator } from './auth-form.models';
interface AuthFormControls {
  readonly name: FormControl<string>;
  readonly email: FormControl<string>;
  readonly password: FormControl<string>;
  readonly confirmPassword: FormControl<string>;
}
interface AuthFormRawValue {
  readonly name: string;
  readonly email: string;
  readonly password: string;
  readonly confirmPassword: string;
}
@Component({
  selector: 'app-auth-form',
  imports: [ReactiveFormsModule],
  templateUrl: './auth-form.html',
})
export class AuthForm implements OnChanges {
  private readonly formBuilder = inject(FormBuilder);
  @Input() registerMode = false;
  @Input() isLoading = false;
  @Input() errorMessage: string | null = null;
  @Output() readonly submitted = new EventEmitter<AuthCredentials>();
  @Output() readonly modeToggle = new EventEmitter<void>();
  @ViewChild('firstInput') private firstInput?: ElementRef<HTMLInputElement>;
  readonly showPassword: WritableSignal<boolean> = signal(false);
  readonly showConfirmPassword: WritableSignal<boolean> = signal(false);
  readonly authForm: FormGroup<AuthFormControls> = this.buildForm();
  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['registerMode']) {
      return;
    }
    this.applyModeValidators();
    this.resetOptionalFieldsOnLogin();
    this.recalculateFormValidity();
    this.resetPasswordVisibility();
    this.focusFirstInput();
  }
  onSubmit(): void {
    if (this.isLoading || this.authForm.invalid) {
      this.authForm.markAllAsTouched();
      return;
    }
    this.submitted.emit(this.buildCredentials());
  }
  private buildForm(): FormGroup<AuthFormControls> {
    return this.formBuilder.nonNullable.group({
      name: this.formBuilder.nonNullable.control(''),
      email: this.formBuilder.nonNullable.control('', [Validators.required, Validators.email]),
      password: this.formBuilder.nonNullable.control('', [Validators.required]),
      confirmPassword: this.formBuilder.nonNullable.control(''),
    });
  }
  private applyModeValidators(): void {
    const { name, password, confirmPassword } = this.authForm.controls;
    name.setValidators(this.registerMode ? [Validators.required, Validators.minLength(MIN_NAME_LENGTH)] : []);
    this.authForm.controls.email.setValidators([Validators.required, Validators.email]);
    password.setValidators(
      this.registerMode
        ? [Validators.required, Validators.minLength(MIN_REGISTER_PASSWORD_LENGTH)]
        : [Validators.required],
    );
    confirmPassword.setValidators(this.registerMode ? [Validators.required] : []);
    this.authForm.setValidators(this.registerMode ? [passwordsMatchValidator] : []);
  }
  private resetOptionalFieldsOnLogin(): void {
    if (this.registerMode) {
      return;
    }
    this.authForm.controls.name.reset('');
    this.authForm.controls.confirmPassword.reset('');
  }
  private recalculateFormValidity(): void {
    Object.values(this.authForm.controls).forEach((control) => control.updateValueAndValidity({ onlySelf: true }));
    this.authForm.updateValueAndValidity();
  }
  private resetPasswordVisibility(): void {
    this.showPassword.set(false);
    this.showConfirmPassword.set(false);
  }
  private focusFirstInput(): void {
    setTimeout(() => this.firstInput?.nativeElement.focus(), FOCUS_DELAY_MS);
  }
  private buildCredentials(): AuthCredentials {
    const raw = this.authForm.getRawValue();
    return {
      name: raw.name.trim(),
      email: raw.email.trim().toLowerCase(),
      password: raw.password,
    };
  }
}
