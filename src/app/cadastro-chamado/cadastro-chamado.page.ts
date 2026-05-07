import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-cadastro-chamado',
  templateUrl: './cadastro-chamado.page.html',
  styleUrls: ['./cadastro-chamado.page.scss'],
  standalone: false,
})
export class CadastroChamadoPage implements OnInit {

  chamado: any = {
    solicitante: '',
    setor: '',
    titulo: '',
    descricao: '',
    prioridade: '',
    dataAbertura: new Date().toISOString().split('T')[0],
    tecnico: '',
    status: 'Aberto',
    observacao: ''
  };

  // Lista de prioridades disponíveis
  prioridades: string[] = ['Baixa', 'Média', 'Alta', 'Urgente'];

  // Lista de setores
  setores: string[] = ['Financeiro', 'RH', 'TI', 'Comercial', 'Administrativo', 'Operacional', 'Outro'];

  // Técnicos ativos para selecionar
  tecnicosAtivos: any[] = [];

  constructor(
    private chamadosService: ChamadosService,
    private router: Router,
    private alertController: AlertController,
    private toastController: ToastController
  ) { }

  ngOnInit() {
    this.tecnicosAtivos = this.chamadosService.listarTecnicosAtivos();
  }

  // Recarregar técnicos ao entrar na página
  ionViewWillEnter() {
    this.tecnicosAtivos = this.chamadosService.listarTecnicosAtivos();
  }

  async salvar() {
    // Validações obrigatórias
    if (!this.chamado.solicitante.trim()) {
      this.mostrarErro('O campo Solicitante é obrigatório.');
      return;
    }
    if (!this.chamado.titulo.trim()) {
      this.mostrarErro('O campo Título é obrigatório.');
      return;
    }
    if (!this.chamado.descricao.trim()) {
      this.mostrarErro('O campo Descrição é obrigatório.');
      return;
    }
    if (!this.chamado.prioridade) {
      this.mostrarErro('O campo Prioridade é obrigatório.');
      return;
    }
    if (!this.chamado.tecnico) {
      this.mostrarErro('O campo Técnico é obrigatório.');
      return;
    }

    // Adicionar chamado ao service
    this.chamadosService.adicionarChamado({ ...this.chamado });

    // Toast de sucesso
    const toast = await this.toastController.create({
      message: 'Chamado cadastrado com sucesso!',
      duration: 2000,
      color: 'success',
      position: 'top',
      icon: 'checkmark-circle-outline'
    });
    await toast.present();

    // Limpar formulário
    this.limparFormulario();

    // Navegar para lista
    this.router.navigate(['/lista-chamados']);
  }

  async mostrarErro(mensagem: string) {
    const alert = await this.alertController.create({
      header: 'Validação',
      message: mensagem,
      buttons: ['OK']
    });
    await alert.present();
  }

  limparFormulario() {
    this.chamado = {
      solicitante: '',
      setor: '',
      titulo: '',
      descricao: '',
      prioridade: '',
      dataAbertura: new Date().toISOString().split('T')[0],
      tecnico: '',
      status: 'Aberto',
      observacao: ''
    };
  }
}
