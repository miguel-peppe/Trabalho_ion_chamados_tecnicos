import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-lista-tecnicos',
  templateUrl: './lista-tecnicos.page.html',
  styleUrls: ['./lista-tecnicos.page.scss'],
  standalone: false,
})
export class ListaTecnicosPage {

  tecnicos: any[] = [];

  constructor(
    private chamadosService: ChamadosService,
    private router: Router,
    private alertController: AlertController,
    private toastController: ToastController
  ) { }

  // Atualiza a lista ao entrar na página
  ionViewWillEnter() {
    this.tecnicos = this.chamadosService.listarTecnicos();
  }

  // Excluir técnico com confirmação
  async excluirTecnico(id: number) {
    const alert = await this.alertController.create({
      header: 'Excluir Técnico',
      message: 'Tem certeza que deseja excluir este técnico?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          handler: async () => {
            this.chamadosService.excluirTecnico(id);
            this.tecnicos = this.chamadosService.listarTecnicos();
            const toast = await this.toastController.create({
              message: 'Técnico excluído com sucesso!',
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

  // Retorna cor da situação
  getCorSituacao(situacao: string): string {
    return situacao === 'Ativo' ? 'success' : 'danger';
  }

  // Retorna ícone da especialidade
  getIconeEspecialidade(especialidade: string): string {
    switch (especialidade) {
      case 'Hardware': return 'desktop-outline';
      case 'Software': return 'code-slash-outline';
      case 'Rede': return 'wifi-outline';
      case 'Impressora': return 'print-outline';
      case 'Sistema interno': return 'server-outline';
      default: return 'construct-outline';
    }
  }
}
