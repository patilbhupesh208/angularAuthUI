import { Component, OnInit } from '@angular/core';
import { UserStoreService } from '../services/user-store.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  userName: string = '';

  constructor(private userStore: UserStoreService) { }

  ngOnInit() {
    this.userStore.getFullNameFromStore().subscribe(name => {
      this.userName = name || '';
    });
  }
}
