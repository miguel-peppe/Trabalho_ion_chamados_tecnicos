import { Component } from '@angular/core';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-resumo',
  templateUrl: './resumo.page.html',
  styleUrls: ['./resumo.page.scss'],
  standalone: false,
})
export class ResumoPage {

  // Contadores por status
  abertos: number = 0;
  emAtendimento: number = 0;
  concluidos: number = 0;
  cancelados: number = 0;

  // Contadores por prioridade
  baixa: number = 0;
  media: number = 0;
  alta: number = 0;
  urgente: number = 0;

  // Totais
  totalChamados: number = 0;
  totalTecnicos: number = 0;

  constructor(private chamadosService: ChamadosService) { }

  // Recalcular ao entrar na página
  ionViewWillEnter() {
    this.calcularResumo();
  }

  calcularResumo() {
    // Totais
    this.totalChamados = this.chamadosService.totalChamados();
    this.totalTecnicos = this.chamadosService.totalTecnicos();

    // Por status
    this.abertos = this.chamadosService.contarPorStatus('Aberto');
    this.emAtendimento = this.chamadosService.contarPorStatus('Em atendimento');
    this.concluidos = this.chamadosService.contarPorStatus('Concluído');
    this.cancelados = this.chamadosService.contarPorStatus('Cancelado');

    // Por prioridade
    this.baixa = this.chamadosService.contarPorPrioridade('Baixa');
    this.media = this.chamadosService.contarPorPrioridade('Média');
    this.alta = this.chamadosService.contarPorPrioridade('Alta');
    this.urgente = this.chamadosService.contarPorPrioridade('Urgente');
  }
}
