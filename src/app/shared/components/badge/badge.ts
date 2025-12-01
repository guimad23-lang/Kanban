import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-badge',
  standalone: false,
  templateUrl: './badge.html',
  styleUrls: ['./badge.scss']
})
export class BadgeComponent {

  // --------------------------------------------------------------
  // @Input() color:
  //   - Permite que o componente receba uma cor do componente pai.
  //   - As cores disponíveis são tipadas como um union type:
  //       'gray' | 'green' | 'yellow' | 'red' | 'blue'
  //   - Caso nenhuma cor seja informada, o padrão é 'gray'.
  //
  // Esse "badge" é usado para mostrar tags e prioridades com cor,
  // então tipar as cores evita erros e mantém consistência visual.
  // --------------------------------------------------------------
  @Input() color: 'gray' | 'green' | 'yellow' | 'red' | 'blue' = 'gray';
}

