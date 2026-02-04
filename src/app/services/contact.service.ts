import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ContactModel } from '../models/contact.model';

@Injectable({
    providedIn: 'root'
})
export class ContactService {
    private apiUrl = 'http://localhost:8080/contact';

    sending = signal<boolean>(false);
    success = signal<boolean>(false);
    error = signal<string>('');

    constructor(private http: HttpClient) { }

    sendMessage(contact: ContactModel): Observable<any> {
        if (!contact.isValid()) {
            const errors = contact.getErrors();
            throw new Error(`Données invalides: ${errors.join(', ')}`);
        }

        this.sending.set(true);
        this.success.set(false);
        this.error.set('');

        return this.http.post(this.apiUrl, {
            nom: contact.nom,
            email: contact.email,
            message: contact.message
        });
    }
}