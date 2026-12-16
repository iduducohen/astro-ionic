import { Injectable } from '@angular/core';
import { PreloadingStrategy, Route } from '@angular/router';
import { Observable, of, timer } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

/** טוען מראש רק מסלולים שסומנו data.preload (לשוניות הראשיות), אחרי שהמסך הראשון התייצב, ולא בחיבור חסכוני. */
@Injectable({ providedIn: 'root' })
export class SelectivePreload implements PreloadingStrategy {
  preload(route: Route, load: () => Observable<unknown>): Observable<unknown> {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!route.data?.['preload'] || saveData) return of(null);
    return timer(3000).pipe(mergeMap(() => load()));
  }
}
