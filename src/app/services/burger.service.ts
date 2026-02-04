import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';
import { Burger, BurgerModel } from '../models/burger.model';

@Injectable({
    providedIn: 'root'
})
export class BurgerService {
    private apiUrl = 'http://localhost:8080/burgers';

    // Signal pour stocker les burgers
    burgers = signal<BurgerModel[]>([]);
    loading = signal<boolean>(false);

    constructor(private http: HttpClient) { }

    loadAllBurgers(): void {
        this.loading.set(true);
        this.http.get<Burger[]>(this.apiUrl).pipe(
            map(burgers => burgers.map(burger => new BurgerModel(burger))),
            tap(burgers => {
                this.burgers.set(burgers);
                this.loading.set(false);
            })
        ).subscribe({
            error: () => this.loading.set(false)
        });
    }

    getAllBurgers(): Observable<BurgerModel[]> {
        return this.http.get<Burger[]>(this.apiUrl).pipe(
            map(burgers => burgers.map(burger => new BurgerModel(burger)))
        );
    }
}