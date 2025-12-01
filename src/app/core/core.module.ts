// core/core.module.ts

import { NgModule, Optional, SkipSelf } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necessário para coisas básicas
import { AuthService } from './services/auth.service'; // Ajuste o caminho conforme o seu projeto
import { StorageService } from './services/storage.service'; // Ajuste o caminho

@NgModule({
  declarations: [], // O CoreModule geralmente não tem componentes de UI
  imports: [
    CommonModule // Adicione CommonModule para diretivas básicas (como *ngIf)
  ],
  providers: [
    // Liste todos os seus serviços Singletons aqui
    AuthService,
    StorageService,
    // json-loader.service.ts, etc.
  ]
})
export class CoreModule {
  // Padrão forRoot() para garantir que o CoreModule só seja importado uma vez (Singleton)
  constructor(@Optional() @SkipSelf() parentModule: CoreModule) {
    if (parentModule) {
      // Lança um erro se o CoreModule for importado por outro módulo que não seja o AppModule
      throw new Error(
        'CoreModule já foi carregado. Importe-o apenas no AppModule.'
      );
    }
  }
}