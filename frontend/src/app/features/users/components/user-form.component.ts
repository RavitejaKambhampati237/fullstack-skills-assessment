import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.css'
})
export class UserFormComponent implements OnChanges {
  @Input() selectedUser: User | null = null;
  @Input() saving = false;
  @Output() save = new EventEmitter<{ id: number | null; payload: { firstName: string; lastName: string; email: string; note: string | null } }>();
  @Output() cancel = new EventEmitter<void>();

  private readonly fb = inject(FormBuilder);

  protected readonly form = this.fb.group({
    firstName: ['', [Validators.required, Validators.maxLength(100)]],
    lastName: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    note: ['', [Validators.maxLength(2000)]]
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedUser']) {
      if (this.selectedUser) {
        this.form.patchValue({
          firstName: this.selectedUser.firstName,
          lastName: this.selectedUser.lastName,
          email: this.selectedUser.email,
          note: this.selectedUser.note ?? ''
        });
      } else {
        this.form.reset({ firstName: '', lastName: '', email: '', note: '' });
      }
    }
  }

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    this.save.emit({
      id: this.selectedUser?.id ?? null,
      payload: {
        firstName: value.firstName!.trim(),
        lastName: value.lastName!.trim(),
        email: value.email!.trim(),
        note: value.note?.trim() ? value.note.trim() : null
      }
    });
  }

  protected get isEditMode(): boolean {
    return !!this.selectedUser;
  }

  protected hasError(controlName: 'firstName' | 'lastName' | 'email' | 'note', errorName: string): boolean {
    const control = this.form.get(controlName);
    return !!control && control.touched && control.hasError(errorName);
  }
}
