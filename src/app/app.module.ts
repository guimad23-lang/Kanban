import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app';
import { CoreModule } from './core/core.module';
import { KanbanModule } from './features/kanban/kanban.module';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, CoreModule, AppRoutingModule, KanbanModule],
  bootstrap: [AppComponent],
  providers: [
    provideAnimations(),
    provideHttpClient()
  ]   // Provedor do HttpClient para toda a aplicação
})

export class AppModule {}
