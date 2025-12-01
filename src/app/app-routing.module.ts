import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './features/kanban/components/login/login';
import { BoardShell } from './features/kanban/components/board-shell/board-shell';
import { authGuard } from './guards/auth-guard';

const routes: Routes = [
  // Rota de login
  { path: 'login', component: LoginComponent },

  // Rota principal (protegida pelo Guard)
  { 
    path: 'home', 
    component: BoardShell, 
    canActivate: [authGuard] 
  },

  // Redireciona a raiz para a rota de login
  { path: '', redirectTo: 'home', pathMatch: 'full' }, 
  
  // Rota curinga para qualquer URL não mapeada
  { path: '**', redirectTo: 'home' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
