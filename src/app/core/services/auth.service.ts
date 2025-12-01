import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

interface UserCredentials {
  username: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly USER_LIST: UserCredentials[] = [
    { username: 'Gael', password: 'gael'},
    { username: 'Guilherme_Bertero', password: 'guilhermebertero'},
    { username: 'Guilherme_Francisco', password: 'guilhermefrancisco'},
    { username: 'João_Gabriel', password: 'joaogabriel'},
    { username: 'Paulo_Manini', password: 'paulomanini'},
  ];

  currentUser: string | null = this.getStoredUser();
  

  // Observable para saber o estado do login
  public isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor(private router: Router) { }

  private hasToken(): boolean {
    // Verifica se existe um 'token' simples no localStorage
    return !!sessionStorage.getItem('auth_token');
  }

  private getStoredUser(): string | null {
    // Tenta pegar o nome de usuário salvo, retorna null se não houver
    return sessionStorage.getItem('user_name');
  }
  
  login(username: string, password: string): boolean {
    // 1. Encontra o usuário na lista que corresponde ao username E password
    const userFound = this.USER_LIST.find(
      u => u.username === username && u.password === password
    );

    if (userFound) {
      // Login bem-sucedido
      sessionStorage.setItem('auth_token', 'simulated_token_123'); 
      
      // 2. Salva o nome de exibição do usuário (userFound.username) no sessionStorage
      sessionStorage.setItem('user_name', userFound.username); 
      
      this.isLoggedInSubject.next(true);
      this.currentUser = userFound.username; // Usa o username para o header
      
      this.router.navigate(['/home']); 
      return true;
    }
    
    // Login falhou
    return false;
  }

  logout(): void {
    sessionStorage.removeItem('auth_token');
    sessionStorage.removeItem('user_name'); // Remove o nome do usuário ao sair
    this.isLoggedInSubject.next(false);
    this.currentUser = null;
    this.router.navigate(['/login']); // Redireciona para o login
  }
}