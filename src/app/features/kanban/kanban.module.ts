import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { KanbanRoutingModule } from './kanban-routing.module';
import { BoardShell } from './components/board-shell/board-shell';
import { ColumnComponent } from './components/column/column';
import { TaskCardComponent } from './components/task-card/task-card';
import { TaskDialogComponent } from './components/task-dialog/task-dialog';
import { FilterBarComponent } from './components/filter-bar/filter-bar';
import { SharedModule } from '../../shared/shared.module';
import { LoginComponent } from './components/login/login';

@NgModule({
  declarations: [
    LoginComponent,
    BoardShell,
    ColumnComponent,
    TaskCardComponent,
    TaskDialogComponent,
    FilterBarComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    DragDropModule,
    SharedModule,
    KanbanRoutingModule
  ]
})
export class KanbanModule {}