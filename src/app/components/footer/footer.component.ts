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
            return;
        }

        this.loading.set(true);

        this.newsletterService.subscribe(newsletter).subscribe({
            next: () => {
                this.message.set('Inscription réussie ! Merci de vous être abonné.');
                this.email.set('');
                this.submitted.set(false);
                this.loading.set(false);

                // Renvoyer à l'accueil après 2 secondes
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