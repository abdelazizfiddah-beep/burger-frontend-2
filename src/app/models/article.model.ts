export type Article = {
    id: number;
    titre: string;
    sous_titre: string | null;
    photo_LP: string | null;
    contenu: string;
    PhBL_Ban: string | null;
    hreF_lien: string | null;
    date_publication: string;
}

export class ArticleModel {
    id: number;
    titre: string;
    sous_titre: string | null;
    photo_LP: string | null;
    contenu: string;
    PhBL_Ban: string | null;
    hreF_lien: string | null;
    date_publication: string;

    constructor(data: Partial<Article> = {}) {
        this.id = data.id || 0;
        this.titre = data.titre || '';
        this.sous_titre = data.sous_titre || null;
        this.photo_LP = data.photo_LP || null;
        this.contenu = data.contenu || '';
        this.PhBL_Ban = data.PhBL_Ban || null;
        this.hreF_lien = data.hreF_lien || null;
        this.date_publication = data.date_publication || '';
    }

    isValid(): boolean {
        return this.titre.length > 0 && this.contenu.length > 0;
    }

    getListPhotoUrl(baseUrl = 'http://localhost:8080'): string {
        if (!this.photo_LP) {
            return `${baseUrl}/uploads/images/articles/default.jpg`;
        }
        return `${baseUrl}/uploads/images/articles/${this.photo_LP}`;
    }
}