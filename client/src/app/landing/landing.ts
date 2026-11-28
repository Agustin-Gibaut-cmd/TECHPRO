import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

interface HeroSlide {
  readonly title: string;
  readonly subtitle: string;
}

interface Feature {
  readonly title: string;
  readonly description: string;
}

@Component({
  selector: 'app-landing',
  templateUrl: './landing.html',
})
export class Landing {
  private readonly router = inject(Router);

  readonly menuOpen = signal(false);
  readonly slideIndex = signal(0);

  readonly slides: readonly HeroSlide[] = [
    {
      title: 'Reparacion tecnica con control total',
      subtitle: 'Gestiona ordenes, clientes y equipos desde un solo lugar.',
    },
    {
      title: 'Inventario y repuestos sin descontrol',
      subtitle: 'Controla stock, SKU y alertas de reposicion.',
    },
    {
      title: 'Trazabilidad de principio a fin',
      subtitle: 'Cada orden tiene estado, historial y responsable.',
    },
  ];

  readonly features: readonly Feature[] = [
    {
      title: 'Recepcion y diagnostico',
      description: 'Registra equipos, fallas y estados de servicio.',
    },
    {
      title: 'Inventario y repuestos',
      description: 'Administra stock, SKU y proveedores.',
    },
    {
      title: 'Ordenes de reparacion',
      description: 'Seguimiento completo por cliente y tecnico.',
    },
    {
      title: 'Reportes y estadisticas',
      description: 'Ventas, stock y metricas del taller.',
    },
  ];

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
}
