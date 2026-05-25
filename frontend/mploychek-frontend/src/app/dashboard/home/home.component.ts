import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatBadgeModule } from '@angular/material/badge';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatToolbarModule,
    MatBadgeModule
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  user: any = null;
  records: any[] = [];
  isLoadingRecords = true;
  displayedColumns: string[] = ['id', 'title', 'status', 'priority', 'date'];

  constructor(
    private userService: UserService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.user = this.authService.getUser();
    console.log('User on init:', this.user);
    setTimeout(() => {
      this.loadRecords();
    }, 100);
  }

  loadRecords(): void {
    this.isLoadingRecords = true;
    this.cdr.detectChanges();
    this.userService.getRecords(0).subscribe({
      next: (res) => {
        this.records = [...res.records];
        this.isLoadingRecords = false;
        this.cdr.detectChanges();
        console.log('Records loaded:', this.records.length);
      },
      error: (err) => {
        console.error('Error:', err);
        this.isLoadingRecords = false;
        this.cdr.detectChanges();
      }
    });
  }

  goToAdmin(): void {
    this.router.navigate(['/admin']);
  }

  logout(): void {
    this.authService.logout();
  }

  isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'Completed': return 'primary';
      case 'In Progress': return 'accent';
      case 'Pending': return 'warn';
      default: return '';
    }
  }
}