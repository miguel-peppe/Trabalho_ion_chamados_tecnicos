import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage {

  usuario: string = '';
  senha: string = '';

  constructor(
    private router: Router,
    private alertController: AlertController
  ) { }

  async login() {
    // Validação: ambos os campos devem estar preenchidos
    if (!this.usuario.trim() || !this.senha.trim()) {
      const alert = await this.alertController.create({
        header: 'Erro de Login',
        message: 'Por favor, preencha o usuário e a senha.',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    // Login simples - qualquer usuário/senha preenchidos permitem acesso
    this.router.navigate(['/menu']);
  }
}
