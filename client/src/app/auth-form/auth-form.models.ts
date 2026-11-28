import { AbstractControl, ValidationErrors } from '@angular/forms';

export interface AuthCredentials {
  readonly name: string;
  readonly email: string;
  readonly password: string;
}

export const MIN_NAME_LENGTH = 2;
export const MIN_REGISTER_PASSWORD_LENGTH = 12;
export const FOCUS_DELAY_MS = 50;

export const passwordsMatchValidator = (
  control: AbstractControl,
): ValidationErrors | null => {
  const password = String(control.get('password')?.value ?? '');
  const confirmPassword = String(control.get('confirmPassword')?.value ?? '');

  if (confirmPassword.length === 0) {
    return null;
  }

  return password === confirmPassword ? null : { passwordMismatch: true };
};
