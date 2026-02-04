export type Categorie = {
    id: number;
    nom: string;
    sous_titre: string | null;
    photo: string | null;
}

export class CategorieModel {
    id: number;
    nom: string;
    sous_titre: string | null;
    photo: string | null;

    constructor(data: Partial<Categorie> = {}) {
        this.id = data.id || 0;
        this.nom = data.nom || '';
        this.sous_titre = data.sous_titre || null;
        this.photo = data.photo || null;
    }

    isValid(): boolean {
        return this.nom.length > 0;
    }

    getPhotoUrl(baseUrl = 'http://localhost:8080'): string {
        if (!this.photo) {
            return `${baseUrl}/uploads/images/icons/default.png`;
        }
        return `${baseUrl}/uploads/images/icons/${this.photo}`;
    }
}