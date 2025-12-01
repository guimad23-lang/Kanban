import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { Task, TaskPriority } from '../../../../shared/models/board.model';

@Component({
  selector: 'app-task-dialog',              // Componente para criar/editar tarefas dentro do modal
  standalone: false,
  templateUrl: './task-dialog.html',        // Template HTML do diálogo
  styleUrls: ['./task-dialog.scss']         // Estilos específicos
})
export class TaskDialogComponent implements OnChanges {

  submitted = false;
  /* 
    @Input() task:
    - Se tiver um objeto Task, o diálogo entra no modo "editar"
    - Se for null, o diálogo fica no modo "criar"
  */
  @Input() task: Task | null = null;

  /*
    @Input() columnId:
    - ID da coluna onde a task será criada ou editada
    - Usado pelo componente pai para saber onde inserir a tarefa
  */
  @Input() columnId: string | null = null;

  /*
    @Output save:
    - Emite um objeto com todos os dados da tarefa (sem ID)
    - O componente pai decide se cria ou atualiza
  */
  @Output() save = new EventEmitter<{
    title: string;
    description?: string;
    priority: TaskPriority;
    tags: string[];
    responsible?: string;
  }>();

  /*
    @Output cancel:
    - Emitido quando o usuário fecha o diálogo sem salvar
  */
  @Output() cancel = new EventEmitter<void>();

  // Formulário usado no template
  form!: FormGroup;

  constructor(private fb: FormBuilder) {
    // Criação do formulário com validações
    this.form = this.fb.group({
      title: ['', Validators.required],         // Título é obrigatório
      description: [''],                        // Descrição é opcional
      priority: ['Média', Validators.required], // Prioridade padrão = "Média"
      tags: [''],                              // Tags serão convertidas de string → array
      responsible: ['', Validators.required]   // Nome de responsável também é obrigatório
    });
  }

  /*
    ngOnChanges:
    - Executado sempre que algum @Input mudar.
    - Aqui verificamos se uma tarefa chegou ou foi removida.
  */
  ngOnChanges(changes: SimpleChanges): void {

    // Se 'task' mudou e existe, significa que estamos EDITANDO uma tarefa
    if (changes['task'] && this.task) {
      this.form.patchValue({
        title: this.task.title,
        description: this.task.description,
        priority: this.task.priority,
        tags: this.task.tags.join(', '),  // Converte array para string: "tag1, tag2"
        responsible: this.task.responsible
      });

    // Se 'task' mudou e agora é null → modo CRIAÇÃO
    } else if (changes['task'] && !this.task) {
      this.form.reset({
        title: '',
        description: '',
        priority: 'Média',
        tags: '',
        responsible: ''
      });
    }
  }

  /*
    submit():
    - Chamado ao salvar o formulário
    - Valida o formulário
    - Constrói o objeto payload com a estrutura correta
    - Emite o evento save
  */
  submit(): void {
    if (this.form.invalid) return;   // Não salva se estiver incompleto

    const value = this.form.value;

    const payload = {
      title: value.title,
      description: value.description,
      priority: value.priority as TaskPriority,

      // Converte a string de tags para array:
      // "tag1, tag2" → ["tag1", "tag2"]
      tags: (value.tags as string)
        .split(',')       // separa por vírgula
        .map(t => t.trim())  // remove espaços
        .filter(Boolean),    // remove vazios (ex.: ", ,")
      
      responsible: value.responsible
    };

    // Envia os dados para o componente pai
    this.save.emit(payload);
  }
}
