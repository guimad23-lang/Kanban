import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BadgeComponent } from './components/badge/badge';
import { ButtonComponent } from './components/button/button.component';
import { ModalComponent } from './components/modal/modal';

@NgModule({
  declarations: [BadgeComponent, ButtonComponent, ModalComponent],
  imports: [CommonModule],
  exports: [BadgeComponent, ButtonComponent, ModalComponent, CommonModule]
})
export class SharedModule {}
