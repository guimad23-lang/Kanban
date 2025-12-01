import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

import { Board, Column, Task, TaskPriority } from '../../../shared/models/board.model';
import { JsonLoaderService } from '../../../core/services/json-loader.service';
import { StorageService } from '../../../core/services/storage.service';

type TaskPayload = {
  title: string;
  description?: string;
  priority: TaskPriority;
  tags: string[];
  responsible?: string;
};

@Injectable({ providedIn: 'root' })
export class BoardService {
  private boardSubject = new BehaviorSubject<Board | null>(null);
  board$ = this.boardSubject.asObservable();

  constructor(
    private jsonLoader: JsonLoaderService,
    private storage: StorageService
  ) {}

  initBoard(): void {
    const stored = this.storage.loadBoard();
    if (stored) {
      this.boardSubject.next(stored);
      return;
    }

    this.jsonLoader.loadBoard().subscribe(board => {
      this.boardSubject.next(board);
      this.storage.saveBoard(board);
    });
  }

  private cloneBoard(board: Board): Board {
    return typeof structuredClone === 'function'
      ? structuredClone(board)
      : JSON.parse(JSON.stringify(board));
  }

  private updateBoard(mutator: (board: Board) => Board): void {
    const current = this.boardSubject.value;
    if (!current) return;
    const updated = mutator(this.cloneBoard(current));
    this.boardSubject.next(updated);
    this.storage.saveBoard(updated);
  }

  createTask(columnId: string, payload: TaskPayload): void {
    this.updateBoard(board => {
      const column = board.columns.find(c => c.id === columnId);
      if (!column) return board;

      const newTask: Task = {
        id: typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `t-${Date.now()}`,
        title: payload.title,
        description: payload.description ?? '',
        priority: payload.priority,
        tags: payload.tags ?? [],
        responsible: payload.responsible ?? '',
        createdAt: new Date().toISOString(),
        completedAt: null,
        order: column.tasks.length
      };

      column.tasks.push(newTask);
      return board;
    });
  }

  updateTask(taskId: string, changes: Partial<TaskPayload>): void {
    this.updateBoard(board => {
      board.columns.forEach(col => {
        const task = col.tasks.find(t => t.id === taskId);
        if (task) {
          Object.assign(task, changes);
        }
      });
      return board;
    });
  }

  deleteTask(taskId: string): void {
    this.updateBoard(board => {
      board.columns.forEach(col => {
        const idx = col.tasks.findIndex(t => t.id === taskId);
        if (idx > -1) {
          col.tasks.splice(idx, 1);
          col.tasks.forEach((t, order) => (t.order = order));
        }
      });
      return board;
    });
  }

  reorderTask(columnId: string, previousIndex: number, currentIndex: number): void {
    this.updateBoard(board => {
      const col = board.columns.find(c => c.id === columnId);
      if (!col) return board;
      const [moved] = col.tasks.splice(previousIndex, 1);
      col.tasks.splice(currentIndex, 0, moved);
      col.tasks.forEach((t, idx) => (t.order = idx));
      return board;
    });
  }

  moveTask(taskId: string, sourceColId: string, targetColId: string, newIndex: number): void {
    this.updateBoard(board => {
      const source = board.columns.find(c => c.id === sourceColId);
      const target = board.columns.find(c => c.id === targetColId);
      if (!source || !target) return board;

      const taskIndex = source.tasks.findIndex(t => t.id === taskId);
      if (taskIndex < 0) return board;

      const [task] = source.tasks.splice(taskIndex, 1);
      target.tasks.splice(newIndex, 0, task);

      source.tasks.forEach((t, idx) => (t.order = idx));
      target.tasks.forEach((t, idx) => (t.order = idx));

      task.completedAt = target.id === 'done' ? new Date().toISOString() : null;
      return board;
    });
  }
}
