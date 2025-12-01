import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Board } from '../../shared/models/board.model';

@Injectable({ providedIn: 'root' })
export class JsonLoaderService {
  constructor(private http: HttpClient) {}

  loadBoard(): Observable<Board> {
    return this.http.get<Board>('assets/data/board.json');
  }
}
