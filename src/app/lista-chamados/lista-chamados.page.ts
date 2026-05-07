import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-lista-chamados',
  templateUrl: './lista-chamados.page.html',
  styleUrls: ['./lista-chamados.page.scss'],
  standalone: false,
})
export class ListaChamadosPage {

  chamados: any[] = [];

  constructor(
    private chamadosService: ChamadosService,
    private router: Router,
    private alertController: AlertController,
    private toastController: ToastController
  ) { }

  // Atualiza a lista ao entrar na página
  ionViewWillEnter() {
    this.chamados = this.chamadosService.listarChamados();
  }

  // Navegar para detalhes do chamado
  verDetalhes(id: number) {
    this.router.navigate(['/detalhes-chamado', id]);
  }

  // Excluir chamado com confirmação
  async excluirChamado(id: number) {
    const alert = await this.alertController.create({
      header: 'Excluir Chamado',
      message: 'Tem certeza que deseja excluir este chamado?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          handler: async () => {
            this.chamadosService.excluirChamado(id);
            this.chamados = this.chamadosService.listarChamados();
            const toast = await this.toastController.create({
              message: 'Chamado excluído com sucesso!',
              duration: 2000,
              color: 'warning',
              position: 'top',
              icon: 'trash-outline'
            });
            await toast.present();
          }
        }
      ]
    });
    await alert.present();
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
