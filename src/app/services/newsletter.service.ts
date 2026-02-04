import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NewsletterModel } from '../models/newsletter.model';

@Injectable({
    providedIn: 'root'
})
export class NewsletterService {
    private apiUrl = 'http://localhost:8080/newsletter';

    sending = signal<boolean>(false);
    success = signal<boolean>(false);
    error = signal<string>('');

    constructor(private http: HttpClient) { }

    subscribe(newsletter: NewsletterModel): Observable<any> {
        if (!newsletter.isValid()) {
            const error = newsletter.getErrorMessage();
            throw new Error(`Données invalides: ${error}`);
        }

        this.sending.set(true);
        this.success.set(false);
        this.error.set('');

        return this.http.post(this.apiUrl, {
            email: newsletter.email
        });
    }
}