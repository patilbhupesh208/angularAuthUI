import { Component, OnInit } from '@angular/core';
import { UserStoreService } from '../../services/user-store.service';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {
  userName: string = '';
  menuOpen: boolean = false;

  constructor(private userStore: UserStoreService, private authService: AuthService) { }

  ngOnInit() {
    this.userStore.getFullNameFromStore().subscribe(name => {
      this.userName = name || '';
    });
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  logout() {
    if (confirm('Are you sure you want to log out?')) {
      this.authService.signOut();
      this.menuOpen = false;
    }
  }
}
