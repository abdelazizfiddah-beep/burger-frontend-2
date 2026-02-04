import { Component, OnInit, AfterViewInit, signal, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BurgerService } from '../../services/burger.service';
import { BurgerModel } from '../../models/burger.model';
import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';

@Component({
    selector: 'app-menu-slider',
    standalone: true,
    imports: [CommonModule],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    templateUrl: './menu-slider.component.html',
    styleUrl: './menu-slider.component.scss'
})
export class MenuSliderComponent implements OnInit, AfterViewInit {
    burgers = signal<BurgerModel[]>([]);
    loading = signal(true);
    private swiper?: Swiper;

    constructor(private burgerService: BurgerService) { }

    ngOnInit(): void {
        this.loadBurgers();
    }

    ngAfterViewInit(): void {
        setTimeout(() => this.initSwiper(), 500);
    }

    loadBurgers(): void {
        this.burgerService.getAllBurgers().subscribe({
            next: (data) => {
                this.burgers.set(data);
                this.loading.set(false);
                setTimeout(() => this.initSwiper(), 100);
            },
            error: (error) => {
                console.error('Error loading burgers:', error);
                this.loading.set(false);
            }
        });
    }

    initSwiper(): void {
        const swiperEl = document.querySelector('.burger-swiper') as HTMLElement;

        if (!swiperEl) {
            console.error('Swiper element not found!');
            return;
        }

        this.swiper = new Swiper('.burger-swiper', {
            modules: [Navigation, Pagination],
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            navigation: {
                nextEl: '.burger-swiper .swiper-button-next',
                prevEl: '.burger-swiper .swiper-button-prev',
            },
            breakpoints: {
                640: {
                    slidesPerView: 1,
                },
                768: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                },
            }
        });

        console.log('Menu Swiper initialized:', this.swiper);
    }
}