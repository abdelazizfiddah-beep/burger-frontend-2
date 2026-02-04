import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../services/contact.service';
import { ContactModel } from '../../models/contact.model';

@Component({
    selector: 'app-contact-form',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './contact-form.component.html',
    styleUrl: './contact-form.component.scss'
})
export class ContactFormComponent {
    nom = signal('');
    email = signal('');
    message = signal('');
    submitted = signal(false);
    loading = signal(false);
    successMessage = signal('');
    errorMessage = signal('');

    constructor(private contactService: ContactService) { }

    onSubmit(): void {
        this.submitted.set(true);
        this.successMessage.set('');
        this.errorMessage.set('');

        const contact = new ContactModel({
            nom: this.nom(),
            email: this.email(),
            message: this.message()
        });

        if (!contact.isValid()) {
            return;
        }

        this.loading.set(true);

        this.contactService.sendMessage(contact).subscribe({
            next: () => {
                this.successMessage.set('Message envoyé avec succès ! Nous vous répondrons bientôt.');
                this.nom.set('');
                this.email.set('');
                this.message.set('');
                this.submitted.set(false);
                this.loading.set(false);
            },
            error: (error) => {
                this.errorMessage.set('Erreur lors de l\'envoi. Veuillez réessayer.');
                this.loading.set(false);
                console.error('Error sending message:', error);
            }
        });
    }

    isFieldInvalid(field: 'nom' | 'email' | 'message'): boolean {
        if (!this.submitted()) return false;

        const contact = new ContactModel({
            nom: this.nom(),
            email: this.email(),
            message: this.message()
        });

        const errors = contact.getErrors();

        if (field === 'nom') return errors.some(e => e.includes('nom'));
        if (field === 'email') return errors.some(e => e.includes('email'));
        if (field === 'message') return errors.some(e => e.includes('message'));

        return false;
    }
}