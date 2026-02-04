export type Burger = {
    id: number;
    photo: string;
    nom: string;
    description: string;
    categorie_id: number;
    categorie_nom?: string;
}

export class BurgerModel {
    id: number;
    photo: string;
    nom: string;
    description: string;
    categorie_id: number;
    categorie_nom?: string;

    constructor(data: Partial<Burger> = {}) {
        this.id = data.id || 0;
        this.photo = data.photo || '';
        this.nom = data.nom || '';
        this.description = data.description || '';
        this.categorie_id = data.categorie_id || 0;
        this.categorie_nom = data.categorie_nom || '';
    }

    isValid(): boolean {
        return this.nom.length > 0 && this.photo.length > 0 && this.categorie_id > 0;
    }

    getPhotoUrl(baseUrl = 'http://localhost:8080'): string {
        return `${baseUrl}/uploads/images/burgers/${this.photo}`;
    }
}