import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton } from '@ionic/angular';
import { LangService } from '../lang.service';
import { ScreenComponent } from '../shell/screen.component';

/** כתובת שלא קיימת: עמוד ידידותי בתוך המעטפת הרגילה (עם תפריט), ודרך חזרה הביתה. */
@Component({
  selector: 'app-not-found',
  imports: [ScreenComponent, RouterLink, IonButton],
  template: `
    <app-screen [title]="lang.text().appTitle">
      <section class="not-found">
        <p class="nf-mark" aria-hidden="true">✦</p>
        <h2 class="page-title">{{ he ? 'הדף לא נמצא' : 'Page not found' }}</h2>
        <p class="nf-text">
          {{ he ? 'הכתובת שהקלדת לא קיימת, או שהדף הועבר. אפשר לחזור לדף הבית או לעיין בשאר הכלים.' : 'This address does not exist, or the page has moved. Go back home or browse the other tools.' }}
        </p>
        <div class="nf-actions">
          <ion-button routerLink="/me" [queryParams]="he ? null : { lang: 'en' }" class="btn-main">
            {{ he ? 'חזרה לדף הבית' : 'Back to home' }}
          </ion-button>
          <ion-button routerLink="/more" [queryParams]="he ? null : { lang: 'en' }" fill="outline">
            {{ he ? 'כל הכלים' : 'All tools' }}
          </ion-button>
        </div>
      </section>
    </app-screen>
  `,
  styles: [`
    .not-found { display: grid; justify-items: center; gap: 12px; padding: 40px 8px; text-align: center; }
    .nf-mark { margin: 0; font-size: 2.4rem; color: #e4c36a; }
    .nf-text { margin: 0; max-width: 34ch; line-height: 1.6; }
    .nf-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 8px; }
  `],
})
export class NotFoundPage {
  readonly lang = inject(LangService);
  get he(): boolean { return this.lang.lang() === 'he'; }
}
