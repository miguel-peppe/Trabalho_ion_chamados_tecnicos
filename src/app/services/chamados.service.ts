import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ChamadosService {

  // Arrays para armazenar os dados em memória
  chamados: any[] = [];
  tecnicos: any[] = [];

  // Controle de IDs auto-incrementais
  private proximoIdChamado: number = 1;
  private proximoIdTecnico: number = 1;

  constructor() {
    // Dados iniciais de exemplo para demonstração
    this.tecnicos = [
      { id: 1, nome: 'Carlos Técnico', especialidade: 'Hardware', contato: 'carlos@email.com', situacao: 'Ativo' },
      { id: 2, nome: 'Ana Redes', especialidade: 'Rede', contato: 'ana@email.com', situacao: 'Ativo' },
      { id: 3, nome: 'Bruno Software', especialidade: 'Software', contato: 'bruno@email.com', situacao: 'Ativo' }
    ];
    this.proximoIdTecnico = 4;

    this.chamados = [
      {
        id: 1,
        solicitante: 'João Silva',
        setor: 'Financeiro',
        titulo: 'Computador não liga',
        descricao: 'O computador do setor financeiro não está ligando.',
        prioridade: 'Alta',
        dataAbertura: '2026-04-30',
        tecnico: 'Carlos Técnico',
        status: 'Aberto',
        observacao: ''
      },
      {
        id: 2,
        solicitante: 'Maria Santos',
        setor: 'RH',
        titulo: 'Impressora com defeito',
        descricao: 'A impressora do RH não imprime corretamente.',
        prioridade: 'Média',
        dataAbertura: '2026-05-01',
        tecnico: 'Ana Redes',
        status: 'Em atendimento',
        observacao: 'Verificando drivers'
      }
    ];
    this.proximoIdChamado = 3;
  }

  // === Métodos de Chamados ===

  adicionarChamado(chamado: any) {
    chamado.id = this.proximoIdChamado++;
    this.chamados.push(chamado);
  }

  listarChamados() {
    return this.chamados;
  }

  buscarChamadoPorId(id: number) {
    return this.chamados.find(c => c.id === id);
  }

  excluirChamado(id: number) {
    this.chamados = this.chamados.filter(c => c.id !== id);
  }

  atualizarStatus(id: number, status: string, observacao: string) {
    const chamado = this.chamados.find(c => c.id === id);
    if (chamado) {
      chamado.status = status;
      chamado.observacao = observacao;
    }
  }

  // === Métodos de Técnicos ===

  adicionarTecnico(tecnico: any) {
    tecnico.id = this.proximoIdTecnico++;
    this.tecnicos.push(tecnico);
  }

  listarTecnicos() {
    return this.tecnicos;
  }

  listarTecnicosAtivos() {
    return this.tecnicos.filter(t => t.situacao === 'Ativo');
  }

  buscarTecnicoPorId(id: number) {
    return this.tecnicos.find(t => t.id === id);
  }

  excluirTecnico(id: number) {
    this.tecnicos = this.tecnicos.filter(t => t.id !== id);
  }

  // === Métodos de Resumo ===

  contarPorStatus(status: string): number {
    return this.chamados.filter(c => c.status === status).length;
  }

  contarPorPrioridade(prioridade: string): number {
    return this.chamados.filter(c => c.prioridade === prioridade).length;
  }

  totalChamados(): number {
    return this.chamados.length;
  }

  totalTecnicos(): number {
    return this.tecnicos.length;
  }
}
