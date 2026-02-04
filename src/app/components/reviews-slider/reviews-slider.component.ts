import { Component, OnInit, AfterViewInit, signal, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AvisService } from '../../services/avis.service';
import { AvisModel } from '../../models/avis.model';
import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

@Component({
    selector: 'app-reviews-slider',
    standalone: true,
    imports: [CommonModule],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    templateUrl: './reviews-slider.component.html',
    styleUrl: './reviews-slider.component.scss'
})
export class ReviewsSliderComponent implements OnInit, AfterViewInit {
    avis = signal<AvisModel[]>([]);
    loading = signal(true);
    private swiper?: Swiper;

    constructor(private avisService: AvisService) { }

    ngOnInit(): void {
        this.loadAvis();
    }

    ngAfterViewInit(): void {
        setTimeout(() => this.initSwiper(), 500);
    }

    loadAvis(): void {
        this.avisService.getAllAvis().subscribe({
            next: (data) => {
                this.avis.set(data);
                this.loading.set(false);
                setTimeout(() => this.initSwiper(), 100);
            },
            error: (error) => {
                console.error('Error loading reviews:', error);
                this.loading.set(false);
            }
        });
    }

    initSwiper(): void {
        const swiperEl = document.querySelector('.reviews-swiper') as HTMLElement;

        if (!swiperEl) {
            console.error('Swiper element not found!');
            return;
        }

        this.swiper = new Swiper('.reviews-swiper', {
            modules: [Navigation, Pagination, Autoplay],
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.reviews-swiper .swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.reviews-swiper .swiper-button-next',
                prevEl: '.reviews-swiper .swiper-button-prev',
            },
        });

        console.log('Reviews Swiper initialized:', this.swiper);
    }
}