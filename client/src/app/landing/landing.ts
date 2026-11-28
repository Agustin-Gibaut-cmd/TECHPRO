import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

import {
  FAQ_ITEMS,
  FEATURES,
  HERO_SLIDES,
  WORKFLOW_STEPS,
  FaqItem,
  Feature,
  HeroSlide,
  Step,
} from './landing.models';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.html',
})
export class Landing {
  private readonly router = inject(Router);

  readonly menuOpen = signal(false);
  readonly slideIndex = signal(0);
  readonly openFaq = signal<number | null>(null);

  readonly slides: readonly HeroSlide[] = HERO_SLIDES;
  readonly features: readonly Feature[] = FEATURES;
  readonly steps: readonly Step[] = WORKFLOW_STEPS;
  readonly faqItems: readonly FaqItem[] = FAQ_ITEMS;

  goToLogin(): void {
    void this.router.navigate(['/login']);
  }

  goToRegister(): void {
    void this.router.navigate(['/register']);
  }

  previousSlide(): void {
    this.slideIndex.update((index: number) =>
      index === 0 ? this.slides.length - 1 : index - 1,
    );
  }

  nextSlide(): void {
    this.slideIndex.update((index: number) =>
      index === this.slides.length - 1 ? 0 : index + 1,
    );
  }

  toggleMenu(): void {
    this.menuOpen.update((value: boolean) => !value);
  }

  toggleFaq(index: number): void {
    this.openFaq.update((current: number | null) =>
      current === index ? null : index,
    );
  }
}
