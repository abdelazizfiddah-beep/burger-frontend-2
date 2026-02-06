import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NewsletterService } from '../../services/newsletter.service';
import { NewsletterModel } from '../../models/newsletter.model';

@Component({
    selector: 'app-footer',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './footer.component.html',
    styleUrl: './footer.component.scss'
})
export class FooterComponent {
    // Signal qui contient la valeur de l'email
    email = signal('');
    submitted = signal(false);
    loading = signal(false);
    message = signal('');

    constructor(private newsletterService: NewsletterService) { }

    onSubmit(): void {
        this.submitted.set(true);
        this.message.set('');

        const newsletter = new NewsletterModel({
            email: this.email()
        });

        if (!newsletter.isValid()) {
            this.message.set(newsletter.getErrorMessage() ?? 'Email invalide');
            return;
        }

        this.loading.set(true);

        this.newsletterService.subscribe(newsletter).subscribe({
            next: (res) => {
                this.message.set(res?.message || 'Inscription réussie ! Merci de vous être abonné.');
                this.email.set('');
                this.submitted.set(false);
                this.loading.set(false);

                setTimeout(() => {
                    this.scrollToTop();
                }, 2000);
            },
            error: (error) => {
                if (error.status === 409) {
                    this.message.set('Cet email est déjà inscrit !');
                } else {
                    this.message.set('Erreur lors de l\'inscription.');
                }
                this.loading.set(false);
                console.error('Error subscribing:', error);
            }
        });
    }

    scrollToTop(): void {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    isEmailInvalid(): boolean {
        if (!this.submitted()) return false;

        const newsletter = new NewsletterModel({
            email: this.email()
        });

        return !newsletter.isValid();
    }
}
