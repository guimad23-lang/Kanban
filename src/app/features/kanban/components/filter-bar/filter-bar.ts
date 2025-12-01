import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

import { TaskPriority } from '../../../../shared/models/board.model';

/* 
  Tipo que representa os filtros da barra de filtragem.
  - search: texto digitado
  - tag: etiqueta selecionada
  - responsible: responsável escolhido
  - priority: prioridade da tarefa (ou "all")
*/
type Filters = {
  search: string;
  tag: string;
  responsible: string;
  priority: TaskPriority | 'all';
};

@Component({
  selector: 'app-filter-bar',      // Nome usado no HTML para este componente
  standalone: false,
  templateUrl: './filter-bar.html', // Template associado (HTML)
  styleUrls: ['./filter-bar.scss']  // Arquivo de estilos
})
export class FilterBarComponent implements OnChanges {

  /* 
    Entrada (vinda do componente pai)
    Lista de tags disponíveis no board
  */
  @Input() tags: string[] = [];

  /* 
    Lista de responsáveis disponíveis no board
  */
  @Input() responsibles: string[] = [];

  /* 
    Lista de prioridades possíveis (vem do pai,
    mas já definimos valores padrão)
  */
  @Input() priorities: TaskPriority[] = ['Baixa', 'Média', 'Alta', 'Urgente'];

  /* 
    Saída (evento)
    - Emite sempre que os valores do formulário mudam
    - Envia o objeto Filters contendo os filtros atualizados
  */
  @Output() filterChange = new EventEmitter<Filters>();

  // Formulário reativo usado para capturar os filtros
  form!: FormGroup;

  constructor(private fb: FormBuilder) {
    /* 
      Cria o formulário com valores padrão:
      - search: vazio
      - tag: all
      - responsible: all
      - priority: all
    */
    this.form = this.fb.group({
      search: [''],
      tag: ['all'],
      responsible: ['all'],
      priority: ['all']
    });

    /* 
      Sempre que o formulário mudar (qualquer campo),
      emitimos o evento filterChange para atualizar a filtragem
    */
    this.form.valueChanges.subscribe(value =>
      this.filterChange.emit(value as Filters)
    );
  }

  /* 
    ngOnChanges é executado quando valores @Input mudam.
    Aqui não fazemos nada porque o formulário já funciona
    automaticamente, mas o método é necessário caso um dia
    seja preciso reagir às mudanças de inputs.
  */
  ngOnChanges(_: SimpleChanges): void {
    // inputs used in template options
  }
}
