import { Component } from '@angular/core';
import { UserPageComponent } from './features/users/pages/user-page.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UserPageComponent],
  template: `<app-user-page></app-user-page>`
})
export class AppComponent {}
