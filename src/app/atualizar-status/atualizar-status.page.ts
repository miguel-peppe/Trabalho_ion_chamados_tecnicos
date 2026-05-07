import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-atualizar-status',
  templateUrl: './atualizar-status.page.html',
  styleUrls: ['./atualizar-status.page.scss'],
  standalone: false,
})
export class AtualizarStatusPage implements OnInit {

  chamado: any = null;
  novoStatus: string = '';
  novaObservacao: string = '';

  // Opções de status disponíveis
  statusOptions: string[] = ['Aberto', 'Em atendimento', 'Concluído', 'Cancelado'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private chamadosService: ChamadosService,
    private alertController: AlertController,
    private toastController: ToastController
  ) { }

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.chamado = this.chamadosService.buscarChamadoPorId(id);

    if (this.chamado) {
      this.novoStatus = this.chamado.status;
      this.novaObservacao = this.chamado.observacao || '';
    }
  }

  async salvar() {
    // Validação
    if (!this.novoStatus) {
      const alert = await this.alertController.create({
        header: 'Validação',
        message: 'Selecione um status.',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    // Atualizar no service
    this.chamadosService.atualizarStatus(this.chamado.id, this.novoStatus, this.novaObservacao);

    // Toast de sucesso
    const toast = await this.toastController.create({
      message: 'Status atualizado com sucesso!',
      duration: 2000,
      color: 'success',
      position: 'top',
      icon: 'checkmark-circle-outline'
    });
    await toast.present();

    // Voltar para detalhes do chamado
    this.router.navigate(['/detalhes-chamado', this.chamado.id]);
  }

  // Retorna cor do status para visual
  getCorStatus(status: string): string {
    switch (status) {
      case 'Aberto': return '#3880ff';
      case 'Em atendimento': return '#ffc409';
      case 'Concluído': return '#2dd36f';
      case 'Cancelado': return '#eb445a';
      default: return '#92949c';
    }
  }
}
