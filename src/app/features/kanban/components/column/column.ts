import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CdkDragDrop } from '@angular/cdk/drag-drop';

import { Column, Task } from '../../../../shared/models/board.model';

@Component({
  selector: 'app-column',
  standalone: false,
  templateUrl: './column.html',
  styleUrls: ['./column.scss']
})
export class ColumnComponent {

  /*
    Recebe uma coluna inteira (id, nome, lista de tasks)
    enviada pelo componente pai (BoardShell).
  */
  @Input() column!: Column;

  /*
    Lista de IDs das colunas conectadas para permitir
    arrastar tarefas entre colunas. Usado pelo CDK Drag & Drop.
  */
  @Input() connectedTo: string[] = [];

  /*
    Evento para criar uma tarefa.
    O componente pai espera receber o ID da coluna onde está criando.
  */
  @Output() createTask = new EventEmitter<string>();

  /*
    Evento para editar uma tarefa.
    O componente pai recebe o objeto Task completo para preencher o modal.
  */
  @Output() editTask = new EventEmitter<Task>();

  /*
    Evento para deletar uma tarefa.
    O pai recebe apenas o ID da task a ser deletada.
  */
  @Output() deleteTask = new EventEmitter<string>();

  /*
    Evento disparado quando uma tarefa é movida (drag & drop).
    Envia todo o objeto CdkDragDrop contendo infos do movimento.
  */
  @Output() dropTask = new EventEmitter<CdkDragDrop<Task[]>>();

  /*
    Dispara evento de criação.
    A coluna atual envia seu próprio ID ao BoardShell.
  */
  onCreate(): void {
    this.createTask.emit(this.column.id);
  }

  /*
    Dispara evento quando o usuário edita uma task.
    Envia o objeto Task completo para edição no modal.
  */
  onEdit(task: Task): void {
    this.editTask.emit(task);
  }

  /*
    Dispara evento de exclusão de tarefa.
    Envia apenas o ID da tarefa a ser removida.
  */
  onDelete(taskId: string): void {
    this.deleteTask.emit(taskId);
  }

  /*
    Dispara evento quando ocorre um drag & drop.
    O BoardShell tratará a lógica de mover/reordenar.
  */
  onDrop(event: CdkDragDrop<Task[]>): void {
    this.dropTask.emit(event);
  }
}

