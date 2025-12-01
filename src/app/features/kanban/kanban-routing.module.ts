import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BoardShell } from './components/board-shell/board-shell';

const routes: Routes = [{ path: '', component: BoardShell }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class KanbanRoutingModule {}
