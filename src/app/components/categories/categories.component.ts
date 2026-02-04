import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategorieService } from '../../services/categorie.service';
import { CategorieModel } from '../../models/categorie.model';

@Component({
    selector: 'app-categories',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './categories.component.html',
    styleUrl: './categories.component.scss'
})
export class CategoriesComponent implements OnInit {
    categories = signal<CategorieModel[]>([]);
    loading = signal(true);

    constructor(private categorieService: CategorieService) { }

    ngOnInit(): void {
        this.loadCategories();
    }

    loadCategories(): void {
        this.categorieService.getAllCategories().subscribe({
            next: (data) => {
                this.categories.set(data);
                this.loading.set(false);
            },
            error: (error) => {
                console.error('Error loading categories:', error);
                this.loading.set(false);
            }
        });
    }

    getCategoryColor(index: number): string {
        const colors = ['orange', 'green', 'yellow'];
        return colors[index % colors.length];
    }
}