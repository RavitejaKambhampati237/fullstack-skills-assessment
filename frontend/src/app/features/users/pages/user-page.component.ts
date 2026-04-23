import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { User, UserPayload } from '../../../core/models/user.model';
import { UserApiService } from '../../../core/services/user-api.service';
import { UserFormComponent } from '../components/user-form.component';
import { UserTableComponent } from '../components/user-table.component';

@Component({
  selector: 'app-user-page',
  standalone: true,
  imports: [CommonModule, UserTableComponent, UserFormComponent],
  templateUrl: './user-page.component.html',
  styleUrl: './user-page.component.css'
})
export class UserPageComponent implements OnInit {
  private readonly userApi = inject(UserApiService);

  protected readonly users = signal<User[]>([]);
  protected readonly selectedUser = signal<User | null>(null);
  protected readonly loading = signal(false);
  protected readonly saving = signal(false);
  protected readonly errorMessage = signal('');

  ngOnInit(): void {
    this.loadUsers();
  }

  protected loadUsers(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.userApi.getUsers()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: users => this.users.set(users),
        error: () => this.errorMessage.set('Failed to load users. Make sure the backend is running on port 8080.')
      });
  }

  protected startCreate(): void {
    this.selectedUser.set(null);
  }

  protected startEdit(user: User): void {
    this.selectedUser.set(user);
    this.errorMessage.set('');
  }

  protected clearSelection(): void {
    this.selectedUser.set(null);
    this.errorMessage.set('');
  }

  protected saveUser(event: { id: number | null; payload: UserPayload }): void {
    this.saving.set(true);
    this.errorMessage.set('');

    const request$ = event.id === null
      ? this.userApi.createUser(event.payload)
      : this.userApi.updateUser(event.id, event.payload);

    request$
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => {
          this.clearSelection();
          this.loadUsers();
        },
        error: (error) => {
          const message = error?.error?.message || 'Unable to save the user.';
          this.errorMessage.set(message);
        }
      });
  }

  protected deleteUser(user: User): void {
    const confirmed = window.confirm(`Delete ${user.firstName} ${user.lastName}?`);
    if (!confirmed) {
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    this.userApi.deleteUser(user.id)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: () => {
          if (this.selectedUser()?.id === user.id) {
            this.clearSelection();
          }
          this.loadUsers();
        },
        error: () => this.errorMessage.set('Unable to delete the user.')
      });
  }
}
