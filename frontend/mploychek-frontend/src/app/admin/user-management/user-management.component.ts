import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatTableModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    MatProgressSpinnerModule,
    MatToolbarModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.scss']
})
export class UserManagementComponent implements OnInit {
  users: any[] = [];
  isLoading = true;
  showForm = false;
  isEditing = false;
  editingUserId = '';
  userForm: FormGroup;
  displayedColumns: string[] = ['userId', 'name', 'email', 'department', 'role', 'status', 'actions'];
  roles = ['General User', 'Admin'];

  constructor(
    private userService: UserService,
    private authService: AuthService,
    private router: Router,
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {
    this.userForm = this.fb.group({
      userId: ['', Validators.required],
      password: ['', Validators.required],
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      department: ['', Validators.required],
      role: ['General User', Validators.required]
    });
  }

  ngOnInit(): void {
    setTimeout(() => this.loadUsers(), 100);
  }

  loadUsers(): void {
    this.isLoading = true;
    this.userService.getAllUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  openAddForm(): void {
    this.isEditing = false;
    this.editingUserId = '';
    this.userForm.reset({ role: 'General User' });
    this.userForm.get('userId')?.enable();
    this.userForm.get('password')?.enable();
    this.showForm = true;
  }

  openEditForm(user: any): void {
    this.isEditing = true;
    this.editingUserId = user._id;
    this.userForm.patchValue({
      userId: user.userId,
      name: user.name,
      email: user.email,
      department: user.department,
      role: user.role
    });
    this.userForm.get('userId')?.disable();
    this.userForm.get('password')?.disable();
    this.showForm = true;
  }

  submitForm(): void {
    if (this.userForm.invalid) return;

    if (this.isEditing) {
      this.userService.updateUser(this.editingUserId, this.userForm.getRawValue()).subscribe({
        next: () => {
          this.snackBar.open('User updated successfully!', 'Close', { duration: 3000 });
          this.showForm = false;
          this.loadUsers();
        },
        error: () => this.snackBar.open('Update failed!', 'Close', { duration: 3000 })
      });
    } else {
      this.userService.createUser(this.userForm.value).subscribe({
        next: () => {
          this.snackBar.open('User created successfully!', 'Close', { duration: 3000 });
          this.showForm = false;
          this.loadUsers();
        },
        error: (err) => this.snackBar.open(err.error?.message || 'Create failed!', 'Close', { duration: 3000 })
      });
    }
  }

  deleteUser(id: string): void {
    if (!confirm('Are you sure you want to delete this user?')) return;
    this.userService.deleteUser(id).subscribe({
      next: () => {
        this.snackBar.open('User deleted!', 'Close', { duration: 3000 });
        this.loadUsers();
      },
      error: () => this.snackBar.open('Delete failed!', 'Close', { duration: 3000 })
    });
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }

  logout(): void {
    this.authService.logout();
  }
}