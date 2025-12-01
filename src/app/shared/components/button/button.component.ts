import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: false,
  templateUrl: './button.html',
  styleUrls: ['./button.scss']
})
export class ButtonComponent {

  // --------------------------------------------------------------
  // @Input() variant:
  //   - Define o estilo visual do botão.
  //   - Pode ser "primary" (botão principal) ou "secondary" (botão neutro).
  //   - O valor padrão é "primary".
  //
  // Essa abordagem permite que o componente pai escolha o estilo
  // sem duplicar código ou criar vários componentes de botão.
  // --------------------------------------------------------------
  @Input() variant: 'primary' | 'secondary' = 'primary';

  // --------------------------------------------------------------
  // @Input() type:
  //   - Define o tipo do botão no formulário HTML.
  //   - Pode ser "button" (não envia form) ou "submit" (envia form).
  //   - Padrão: "button".
  //
  // Isso garante que o app controle corretamente quando o botão
  // dispara um submit, evitando comportamentos inesperados.
  // --------------------------------------------------------------
  @Input() type: 'button' | 'submit' = 'button';
}
