import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: false,
})
export class MenuPage {

  // Opções do menu principal
  menuItems = [
    { titulo: 'Cadastrar Chamado', icone: 'add-circle-outline', rota: '/cadastro-chamado', cor: '#e94560' },
    { titulo: 'Lista de Chamados', icone: 'list-outline', rota: '/lista-chamados', cor: '#0f3460' },
    { titulo: 'Cadastrar Técnico', icone: 'person-add-outline', rota: '/cadastro-tecnico', cor: '#533483' },
    { titulo: 'Lista de Técnicos', icone: 'people-outline', rota: '/lista-tecnicos', cor: '#16213e' },
    { titulo: 'Resumo', icone: 'bar-chart-outline', rota: '/resumo', cor: '#1a936f' },
    { titulo: 'Sobre', icone: 'information-circle-outline', rota: '/sobre', cor: '#3d5a80' },
  ];

  constructor(
    private router: Router,
    private alertController: AlertController
  ) { }

  navegar(rota: string) {
    this.router.navigate([rota]);
  }

  async sair() {
    const alert = await this.alertController.create({
      header: 'Sair',
      message: 'Deseja realmente sair do sistema?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Sair',
          handler: () => {
            this.router.navigate(['/login']);
          }
        }
      ]
    });
    await alert.present();
  }
}
