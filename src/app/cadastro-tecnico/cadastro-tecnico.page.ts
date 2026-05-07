import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-cadastro-tecnico',
  templateUrl: './cadastro-tecnico.page.html',
  styleUrls: ['./cadastro-tecnico.page.scss'],
  standalone: false,
})
export class CadastroTecnicoPage {

  tecnico: any = {
    nome: '',
    especialidade: '',
    contato: '',
    situacao: 'Ativo'
  };

  // Opções de especialidade conforme enunciado
  especialidades: string[] = ['Hardware', 'Software', 'Rede', 'Impressora', 'Sistema interno', 'Outros'];

  // Opções de situação
  situacoes: string[] = ['Ativo', 'Inativo'];

  constructor(
    private chamadosService: ChamadosService,
    private router: Router,
    private alertController: AlertController,
    private toastController: ToastController
  ) { }

  async salvar() {
    // Validações obrigatórias
    if (!this.tecnico.nome.trim()) {
      this.mostrarErro('O campo Nome é obrigatório.');
      return;
    }
    if (!this.tecnico.especialidade) {
      this.mostrarErro('O campo Especialidade é obrigatório.');
      return;
    }
    if (!this.tecnico.contato.trim()) {
      this.mostrarErro('O campo Contato é obrigatório.');
      return;
    }

    // Adicionar técnico ao service
    this.chamadosService.adicionarTecnico({ ...this.tecnico });

    // Toast de sucesso
    const toast = await this.toastController.create({
      message: 'Técnico cadastrado com sucesso!',
      duration: 2000,
      color: 'success',
      position: 'top',
      icon: 'checkmark-circle-outline'
    });
    await toast.present();

    // Limpar formulário
    this.limparFormulario();

    // Navegar para lista de técnicos
    this.router.navigate(['/lista-tecnicos']);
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
    this.tecnico = {
      nome: '',
      especialidade: '',
      contato: '',
      situacao: 'Ativo'
    };
  }
}
