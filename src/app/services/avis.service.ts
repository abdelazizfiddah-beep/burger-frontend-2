import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';
import { Avis, AvisModel } from '../models/avis.model';

@Injectable({
    providedIn: 'root'
})
export class AvisService {
    private apiUrl = 'http://localhost:8080/avis';

    avisList = signal<AvisModel[]>([]);
    loading = signal<boolean>(false);

    constructor(private http: HttpClient) { }

    loadAllAvis(): void {
        this.loading.set(true);
        this.http.get<Avis[]>(this.apiUrl).pipe(
            map(avis => avis.map(a => new AvisModel(a))),
            tap(avis => {
                this.avisList.set(avis);
                this.loading.set(false);
            })
        ).subscribe({
            error: () => this.loading.set(false)
        });
    }

    getAllAvis(): Observable<AvisModel[]> {
        return this.http.get<Avis[]>(this.apiUrl).pipe(
            map(avis => avis.map(a => new AvisModel(a)))
        );
    }
}