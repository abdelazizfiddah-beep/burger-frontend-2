import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';
import { Categorie, CategorieModel } from '../models/categorie.model';

@Injectable({
    providedIn: 'root'
})
export class CategorieService {
    private apiUrl = 'http://localhost:8080/categories';

    categories = signal<CategorieModel[]>([]);
    loading = signal<boolean>(false);

    constructor(private http: HttpClient) { }

    loadAllCategories(): void {
        this.loading.set(true);
        this.http.get<Categorie[]>(this.apiUrl).pipe(
            map(categories => categories.map(cat => new CategorieModel(cat))),
            tap(categories => {
                this.categories.set(categories);
                this.loading.set(false);
            })
        ).subscribe({
            error: () => this.loading.set(false)
        });
    }

    getAllCategories(): Observable<CategorieModel[]> {
        return this.http.get<Categorie[]>(this.apiUrl).pipe(
            map(categories => categories.map(cat => new CategorieModel(cat)))
        );
    }
}