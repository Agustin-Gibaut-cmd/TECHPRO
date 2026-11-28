import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.html',
})
export class Landing {
  private readonly router = inject(Router);

  goToLogin(): void {
    void this.router.navigate(['/login']);
  }
}
