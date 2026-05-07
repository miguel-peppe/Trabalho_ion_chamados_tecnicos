import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-detalhes-chamado',
  templateUrl: './detalhes-chamado.page.html',
  styleUrls: ['./detalhes-chamado.page.scss'],
  standalone: false,
})
export class DetalhesChamadoPage implements OnInit {

  chamado: any = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private chamadosService: ChamadosService
  ) { }

  ngOnInit() {
    this.carregarChamado();
  }

  // Recarregar dados ao voltar para esta página
  ionViewWillEnter() {
    this.carregarChamado();
  }

  carregarChamado() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.chamado = this.chamadosService.buscarChamadoPorId(id);
  }

  // Navegar para a tela de atualização de status
  atualizarStatus() {
    if (this.chamado) {
      this.router.navigate(['/atualizar-status', this.chamado.id]);
    }
  }

  // Retorna cor baseada na prioridade
  getCorPrioridade(prioridade: string): string {
    switch (prioridade) {
      case 'Urgente': return '#ff1744';
      case 'Alta': return '#ff9100';
      case 'Média': return '#ffea00';
      case 'Baixa': return '#00e676';
      default: return '#ffffff';
    }
  }

  // Retorna cor baseada no status
  getCorStatus(status: string): string {
    switch (status) {
      case 'Aberto': return 'primary';
      case 'Em atendimento': return 'warning';
      case 'Concluído': return 'success';
      case 'Cancelado': return 'danger';
      default: return 'medium';
    }
  }
}
