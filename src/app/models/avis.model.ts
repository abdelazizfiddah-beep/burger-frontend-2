export type Avis = {
    id: number;
    nom: string;
    prenom: string;
    photo: string | null;
    note: number;
    date_avis: string;
    commentaire: string;
}

export class AvisModel {
    id: number;
    nom: string;
    prenom: string;
    photo: string | null;
    note: number;
    date_avis: string;
    commentaire: string;

    constructor(data: Partial<Avis> = {}) {
        this.id = data.id || 0;
        this.nom = data.nom || '';
        this.prenom = data.prenom || '';
        this.photo = data.photo || null;
        this.note = data.note || 0;
        this.date_avis = data.date_avis || '';
        this.commentaire = data.commentaire || '';
    }

    isValid(): boolean {
        return (
            this.nom.length > 0 &&
            this.prenom.length > 0 &&
            this.commentaire.length > 0 &&
            this.note >= 1 &&
            this.note <= 5
        );
    }

    getFullName(): string {
        return `${this.prenom} ${this.nom.toUpperCase()}`;
    }

    getPhotoUrl(baseUrl = 'http://localhost:8080'): string {
        if (!this.photo) {
            return `${baseUrl}/uploads/images/avatars/default.png`;
        }
        return `${baseUrl}/uploads/images/avatars/${this.photo}`;
    }

    getStars(): boolean[] {
        return Array(5).fill(false).map((_, index) => index < this.note);
    }
}