import {Component, inject} from '@angular/core';
import {AuthService} from '../../services/auth-service';
import {Router} from '@angular/router';
import {AuthDb} from '../../services/auth-db';
import {ChangePasswordForm} from '../change-password-form/change-password-form';
import {ChangeUserPasswordModel} from '../../models/auth/ChangeUserPasswordModel';

@Component({
  selector: 'app-change-password-page',
  imports: [
    ChangePasswordForm
  ],
  templateUrl: './change-password-page.html',
  styleUrl: './change-password-page.css',
})
export class ChangePasswordPage {
  router = inject(Router);
  authDb = inject(AuthDb);
  authService = inject(AuthService);

  async onSubmit(changeUserPasswordModel: ChangeUserPasswordModel) {
    await this.authDb.changeUserPassword(changeUserPasswordModel)
    await this.router.navigate(['/']);
  }

  async bacKToList() {
    await this.router.navigate(["/"])
  }
}
