import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export type User = {
    id: number;
    username: string;
    email: string;
}

export type AuthResponse = {
    message: string;
    token: string;
    user: User;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = 'http://localhost:8080/auth';

    // Signal pour l'utilisateur actuel
    currentUser = signal<User | null>(this.getUserFromStorage());
    isAuthenticated = signal<boolean>(!!localStorage.getItem('jwt_token'));

    constructor(private http: HttpClient) { }

    login(username: string, password: string): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(this.apiUrl, { username, password }).pipe(
            tap(response => {
                if (response.token) {
                    localStorage.setItem('jwt_token', response.token);
                    localStorage.setItem('user', JSON.stringify(response.user));
                    this.currentUser.set(response.user);
                    this.isAuthenticated.set(true);
                }
            })
        );
    }

    logout(): void {
        localStorage.removeItem('jwt_token');
        localStorage.removeItem('user');
        this.currentUser.set(null);
        this.isAuthenticated.set(false);
    }

    getToken(): string | null {
        return localStorage.getItem('jwt_token');
    }

    private getUserFromStorage(): User | null {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    }
}