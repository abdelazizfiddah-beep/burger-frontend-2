import { Component } from '@angular/core';

import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { CategoriesComponent } from './components/categories/categories.component';
import { AboutComponent } from './components/about/about.component';
import { HotDealComponent } from './components/hot-deal/hot-deal.component';
import { MenuSliderComponent } from './components/menu-slider/menu-slider.component';
import { ReviewsSliderComponent } from './components/reviews-slider/reviews-slider.component';
import { VideoSectionComponent } from './components/video-section/video-section.component';
import { ContactFormComponent } from './components/contact-form/contact-form.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    CategoriesComponent,
    AboutComponent,
    HotDealComponent,
    MenuSliderComponent,
    ReviewsSliderComponent,
    VideoSectionComponent,
    ContactFormComponent,
    FooterComponent,
  ],
  template: `
    <app-header></app-header>
    <main>
      <app-hero></app-hero>
      <app-categories></app-categories>
      <app-about></app-about>
      <app-hot-deal></app-hot-deal>
      <app-menu-slider></app-menu-slider>
      <app-reviews-slider></app-reviews-slider>
      <app-video-section></app-video-section>
      <app-contact-form></app-contact-form>
    </main>
    <app-footer></app-footer>
  `,
  styles: [`
    main {
      overflow-x: hidden;
    }
  `],
})
export class AppComponent { }
