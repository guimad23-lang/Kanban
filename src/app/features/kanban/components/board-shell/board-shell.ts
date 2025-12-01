import { Component, OnInit } from '@angular/core';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';
import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { BoardService } from '../../services/board.service';
import { Board, Column, Task, TaskPriority } from '../../../../shared/models/board.model';
import { AuthService } from '../../../../core/services/auth.service';

// Tipo que representa os filtros aplicados no kanban
type Filters = {
  search: string;
  tag: string;
  responsible: string;
  priority: TaskPriority | 'all';
};

@Component({
  selector: 'app-board-shell',
  standalone: false,
  templateUrl: './board-shell.html',
  styleUrls: ['./board-shell.scss']
})
export class BoardShell implements OnInit {

  userName: string = '';
  // BehaviorSubject armazena o estado dos filtros e permite que outros se inscrevam
  private filters$ = new BehaviorSubject<Filters>({
    search: '',
    tag: 'all',
    responsible: 'all',
    priority: 'all'
  });

  // A "view model" que junta os dados da board e os filtros
  vm$!: Observable<{
    board: Board | null;
    filters: Filters;
    filteredBoard: Board | null;
    tags: string[];
    responsibles: string[];
    priorities: TaskPriority[];
  }>;

  // Controle do diálogo de criação/edição
  dialogOpen = false;
  dialogTask: Task | null = null;
  dialogColumnId: string | null = null;
  dialogMode: 'create' | 'edit' = 'create';

  constructor(private boardService: BoardService, private authService: AuthService) {

    // vm$ junta os dados do board e dos filtros em uma única observable
    this.vm$ = combineLatest([
      this.boardService.board$, // board atual
      this.filters$             // filtros aplicados
    ]).pipe(
      map(([board, filters]) => ({
        board,
        filters,

        // Aplica os filtros só se houver board carregado
        filteredBoard: board ? this.applyFilters(board, filters) : null,

        // Lista de tags existentes no board (remove duplicadas)
        tags: board
          ? Array.from(new Set(board.columns.flatMap(c => c.tasks.flatMap(t => t.tags))))
          : [],

        // Lista de responsáveis existentes
        responsibles: board
          ? Array.from(
              new Set(
                board.columns.flatMap(c =>
                  c.tasks.map(t => t.responsible).filter(Boolean) as string[]
                )
              )
            )
          : [],

        // Lista fixa de prioridades
        priorities: ['Baixa', 'Média', 'Alta', 'Urgente'] as TaskPriority[]
      }))
    );
  }

  ngOnInit(): void {
    this.boardService.initBoard();
    this.userName = this.authService.currentUser || 'user';
  }

  onLogout(): void {
    this.authService.logout(); 
    // O AuthService já remove o token e redireciona para /login
  }

  // Atualiza os filtros quando o usuário altera algum campo
  onFilterChange(filters: Filters): void {
    this.filters$.next(filters);
  }

  // Abre modal de criar nova tarefa
  openCreate(columnId: string): void {
    this.dialogMode = 'create';
    this.dialogColumnId = columnId;
    this.dialogTask = null;
    this.dialogOpen = true;
  }

  // Abre modal de edição de tarefa existente
  openEdit(columnId: string, task: Task): void {
    this.dialogMode = 'edit';
    this.dialogColumnId = columnId;
    this.dialogTask = task;
    this.dialogOpen = true;
  }

  // Fecha modal
  closeDialog(): void {
    this.dialogOpen = false;
    this.dialogTask = null;
    this.dialogColumnId = null;
  }

  // Retorna os IDs das colunas conectadas para drag&drop
  connectedTo(columns: Column[] | null | undefined): string[] {
    return columns ? columns.map(c => c.id) : [];
  }

  // Salva criação ou edição de tarefa
  saveTask(payload: {
    title: string;
    description?: string;
    priority: TaskPriority;
    tags: string[];
    responsible?: string;
  }): void {

    // Não faz nada se a coluna não está definida
    if (!this.dialogColumnId) return;

    if (this.dialogMode === 'create') {
      // Criar nova tarefa
      this.boardService.createTask(this.dialogColumnId, payload);
    } else if (this.dialogTask) {
      // Editar tarefa existente
      this.boardService.updateTask(this.dialogTask.id, payload);
    }

    this.closeDialog();
  }

  // Remove uma tarefa
  deleteTask(columnId: string, taskId: string): void {
    this.boardService.deleteTask(taskId);
  }

  // Handler do drag and drop
  drop(event: CdkDragDrop<Task[]>): void {
    const sourceColId = event.previousContainer.id; // coluna de origem
    const targetColId = event.container.id;         // coluna destino

    // Se arrastou dentro da mesma coluna, só reordena
    if (sourceColId === targetColId) {
      this.boardService.reorderTask(targetColId, event.previousIndex, event.currentIndex);
      return;
    }

    // Se mudou de coluna, move o item
    const task = event.item.data as Task;
    this.boardService.moveTask(task.id, sourceColId, targetColId, event.currentIndex);
  }

  // Aplica todos os filtros na board e retorna uma board filtrada
  private applyFilters(board: Board, filters: Filters): Board {
    const filteredColumns: Column[] = board.columns.map(col => ({
      ...col,
      tasks: col.tasks.filter(task => {

        // Filtro de texto (busca no título e descrição)
        const matchesText =
          !filters.search ||
          task.title.toLowerCase().includes(filters.search.toLowerCase()) ||
          (task.description ?? '').toLowerCase().includes(filters.search.toLowerCase());

        // Filtro de tag
        const matchesTag =
          filters.tag === 'all' || task.tags.includes(filters.tag);

        // Filtro de responsável
        const matchesResponsible =
          filters.responsible === 'all' ||
          task.responsible === filters.responsible;

        // Filtro de prioridade
        const matchesPriority =
          filters.priority === 'all' ||
          task.priority === filters.priority;

        return (
          matchesText &&
          matchesTag &&
          matchesResponsible &&
          matchesPriority
        );
      })
    }));

    // Retorna uma nova board com colunas filtradas
    return { ...board, columns: filteredColumns };
  }
}

