export type Contact = {
    id?: number;
    nom: string;
    email: string;
    message: string;
    date_envoi?: string;
}

export class ContactModel {
    id?: number;
    nom: string;
    email: string;
    message: string;
    date_envoi?: string;

    constructor(data: Partial<Contact> = {}) {
        this.id = data.id;
        this.nom = data.nom || '';
        this.email = data.email || '';
        this.message = data.message || '';
        this.date_envoi = data.date_envoi;
    }

    isValid(): boolean {
        return (
            this.nom.length > 0 &&
            this.email.length > 0 &&
            this.isValidEmail() &&
            this.message.length > 10
        );
    }

    private isValidEmail(): boolean {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(this.email);
    }

    getErrors(): string[] {
        const errors: string[] = [];

        if (this.nom.length === 0) errors.push('Le nom est requis');
        if (this.email.length === 0) errors.push('L\'email est requis');
        else if (!this.isValidEmail()) errors.push('L\'email n\'est pas valide');
        if (this.message.length === 0) errors.push('Le message est requis');
        else if (this.message.length < 10) errors.push('Le message doit contenir au moins 10 caractères');

        return errors;
    }
}