import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly storageKey = 'angular-crud-auth';

  login(username: string, password: string): boolean {
    if (username === 'admin' && password === '123') {
      sessionStorage.setItem(this.storageKey, 'authenticated');
      return true;
    }
    return false;
  }

  logout(): void {
    sessionStorage.removeItem(this.storageKey);
  }

  isLoggedIn(): boolean {
    return sessionStorage.getItem(this.storageKey) === 'authenticated';
  }
}
