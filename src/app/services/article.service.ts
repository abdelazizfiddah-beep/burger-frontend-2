import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Article, ArticleModel } from '../models/article.model';

@Injectable({
    providedIn: 'root'
})
export class ArticleService {
    private apiUrl = 'http://localhost:8080/articles';

    constructor(private http: HttpClient) { }

    getAllArticles(): Observable<ArticleModel[]> {
        return this.http.get<Article[]>(this.apiUrl).pipe(
            map(articles => articles.map(article => new ArticleModel(article)))
        );
    }

    getArticleById(id: number): Observable<ArticleModel> {
        return this.http.get<Article>(`${this.apiUrl}/${id}`).pipe(
            map(article => new ArticleModel(article))
        );
    }
}