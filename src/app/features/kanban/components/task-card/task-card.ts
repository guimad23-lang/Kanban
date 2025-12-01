import { Component, EventEmitter, Input, Output } from '@angular/core';

import { Task } from '../../../../shared/models/board.model';

@Component({
  selector: 'app-task-card',           // Nome usado no HTML para este componente
  standalone: false,
  templateUrl: './task-card.html',      // Arquivo HTML associado ao cartão
  styleUrls: ['./task-card.scss']       // Estilos específicos do cartão de tarefa
})
export class TaskCardComponent {

  /* 
    @Input()
    Recebe uma tarefa completa (Task) do componente pai.
    Essa tarefa contém: título, descrição, tags, prioridade etc.
  */
  @Input() task!: Task;

  /* 
    @Output()
    Eventos emitidos quando o usuário interage com a tarefa:
    - open: quando abre detalhes (se houver)
    - edit: quando clica para editar a tarefa
    - delete: quando clica para deletar
  */
  @Output() open = new EventEmitter<void>();
  @Output() edit = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();

  /* 
    Função que retorna a cor correspondente à prioridade da tarefa.
    Isso é usado para estilizar visualmente o cartão no HTML.
    - urgent -> vermelho
    - high   -> amarelo
    - medium -> azul
    - default / low -> cinza
  */
  priorityColor(priority: string): 'gray' | 'green' | 'yellow' | 'red' | 'blue' {
    switch (priority) {
      case 'Urgente':
        return 'red';
      case 'Alta':
        return 'yellow';
      case 'Média':
        return 'blue';
      default:
        // baixa prioridade ou vazia
        return 'gray';
    }
  }
}

