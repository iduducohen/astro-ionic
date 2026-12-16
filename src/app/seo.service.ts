import { Injectable, effect, inject } from '@angular/core';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { NOT_FOUND_PAGE, applyDocumentSeo, pageForPath } from '../core/seo';
import { LangService } from './lang.service';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly router = inject(Router);
  private readonly lang = inject(LangService);

  constructor() {
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => this.apply());
    effect(() => {
      this.lang.lang();
      this.apply();
    });
  }

  private apply(): void {
    const path = this.router.url.split('?')[0] || '/';
    const notFound = this.isNotFound();
    applyDocumentSeo(notFound ? NOT_FOUND_PAGE : pageForPath(path), this.lang.lang(), notFound);
  }

  /** הנתיב הפעיל הוא ה-wildcard של עמוד "לא נמצא" */
  private isNotFound(): boolean {
    let snap: ActivatedRouteSnapshot = this.router.routerState.snapshot.root;
    while (snap.firstChild) snap = snap.firstChild;
    return snap.routeConfig?.path === '**';
  }
}
