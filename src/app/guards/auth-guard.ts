// src/app/guards/auth.guard.ts
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../core/services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedInSubject.value) {
    return true; // Usuário logado, permite acesso
  } else {
    router.navigate(['/login']); // Não logado, redireciona para o login
    return false;
  }
};