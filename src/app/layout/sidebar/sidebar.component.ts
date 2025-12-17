import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserStoreService } from '../../services/user-store.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  imports: [RouterModule, CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent implements OnInit {
  userName: string = '';

  constructor(private authService: AuthService, private userStore: UserStoreService) { }

  ngOnInit() {
    this.userStore.getFullNameFromStore().subscribe(name => {
      this.userName = name || 'User';
    });
  }

  logout() {
    this.authService.signOut();
  }
}
