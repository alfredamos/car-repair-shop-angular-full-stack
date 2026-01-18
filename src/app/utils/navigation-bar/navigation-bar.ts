import {Component, Inject, inject, OnInit, PLATFORM_ID} from '@angular/core';
import {isPlatformBrowser, NgClass} from '@angular/common';
import {RouterLink} from '@angular/router';
import {SettingsDropDown} from '../settings-drop-down/settings-drop-down';
import {AdminDropDown} from '../admin-drop-down/admin-drop-down';
import {AuthService} from '../../services/auth-service';
import {AuthDb} from '../../services/auth-db';

@Component({
  selector: 'app-navigation-bar',
  imports: [
    NgClass,
    RouterLink,
    SettingsDropDown,
    AdminDropDown
  ],
  templateUrl: './navigation-bar.html',
  styleUrl: './navigation-bar.css',
})
export class NavigationBar{
  isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  authDb = inject(AuthDb)
  authService = inject(AuthService);

  isMenuOpen = false;



  toggleMenu(){
    this.isMenuOpen = !this.isMenuOpen;
  }

  async onLogout() {
    await this.authDb.logoutUser()
  }

  async refreshUserToken(){
    await this.authDb.refreshUserToken()
  }
}
