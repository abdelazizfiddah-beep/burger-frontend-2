export type Newsletter = {
    id?: number;
    email: string;
    is_subscribed?: boolean;
    date_inscription?: string;
}

export class NewsletterModel {
    id?: number;
    email: string;
    is_subscribed?: boolean;
    date_inscription?: string;

    constructor(data: Partial<Newsletter> = {}) {
        this.id = data.id;
        this.email = data.email || '';
        this.is_subscribed = data.is_subscribed !== undefined ? data.is_subscribed : true;
        this.date_inscription = data.date_inscription;
    }

    isValid(): boolean {
        return this.email.length > 0 && this.isValidEmail();
    }

    private isValidEmail(): boolean {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(this.email);
    }

    getErrorMessage(): string | null {
        if (this.email.length === 0) return 'L\'email est requis';
        if (!this.isValidEmail()) return 'L\'email n\'est pas valide';
        return null;
    }
}