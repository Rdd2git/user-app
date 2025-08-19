import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { User } from './user';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  users: User[] = [
    { id: 1, name: 'Иван Иванов', email: 'ivanov@example.com', active: true },
    { id: 2, name: 'Мария Петрова', email: 'petrova@example.com', active: false },
    { id: 3, name: 'Сергей Смирнов', email: 'smirnov@example.com', active: true },
    { id: 4, name: 'Анна Кузнецова', email: 'kuznetsova@example.com', active: false },
    { id: 5, name: 'Дмитрий Соколов', email: 'sokolov@example.com', active: true },
  ];

  searchTerm: string = '';
  activityFilter: string = 'all';
  selectedEmail: string | null = null;

  get filteredUsers(): User[] {
    return this.users.filter((user) => {
      const matchesName = user.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesActivity =
        this.activityFilter === 'all' ||
        (this.activityFilter === 'active' && user.active) ||
        (this.activityFilter === 'inactive' && !user.active);
      return matchesName && matchesActivity;
    });
  }

  onUserClick(user: User): void {
    this.selectedEmail = user.email;
  }
}
