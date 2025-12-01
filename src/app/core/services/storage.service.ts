import { Injectable } from '@angular/core';
import { Board } from '../../shared/models/board.model';

const STORAGE_KEY = 'kanban-board';

@Injectable({ providedIn: 'root' })
export class StorageService {
  loadBoard(): Board | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  saveBoard(board: Board): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
  }

  clear(): void {
    localStorage.removeItem(STORAGE_KEY);
  }
}
