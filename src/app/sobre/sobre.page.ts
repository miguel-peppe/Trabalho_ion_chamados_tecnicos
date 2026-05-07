import { Component } from '@angular/core';

@Component({
  selector: 'app-sobre',
  templateUrl: './sobre.page.html',
  styleUrls: ['./sobre.page.scss'],
  standalone: false,
})
export class SobrePage {

  // Informações sobre o aplicativo
  appInfo = {
    nome: 'Chamados Técnicos',
    versao: '1.0.0',
    aluno: 'Pedro',
    disciplina: 'Desenvolvimento Mobile',
    objetivo: 'Aplicativo para controle de chamados técnicos, permitindo cadastro, listagem, acompanhamento e atualização de chamados, com dados armazenados em arrays sem uso de banco de dados.',
    tecnologias: [
      { nome: 'Ionic Framework', icone: 'logo-ionic' },
      { nome: 'Angular', icone: 'logo-angular' },
      { nome: 'TypeScript', icone: 'code-slash-outline' },
      { nome: 'SCSS', icone: 'color-palette-outline' },
    ]
  };

  constructor() { }
}
