import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-modal',
  standalone: false,
  templateUrl: './modal.html',
  styleUrls: ['./modal.scss']
})
export class ModalComponent {

  // --------------------------------------------------------------
  // @Output() close:
  //   - Emite um evento quando o modal deve ser fechado.
  //   - O componente pai escuta esse evento para remover ou ocultar o modal.
  //
  // O modal não decide sozinho quando fecha — quem decide é o componente pai.
  // Essa separação evita lógica acoplada e deixa o modal reutilizável.
  // --------------------------------------------------------------
  @Output() close = new EventEmitter<void>();
}
