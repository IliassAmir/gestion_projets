import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './status-badge.component.html',
  styleUrls: ['./status-badge.component.css']
})
export class StatusBadgeComponent {

  /**
   * Reçoit le statut (TO_DO, IN_PROGRESS, DONE)
   */
  @Input() status: string = '';
  @Input() task!: Task;


  /**
   * Retourne une classe CSS en fonction du statut
   */
  get badgeClass(): string {
    switch (this.status) {
      case 'DONE':
        return 'badge badge-success';
      case 'IN_PROGRESS':
        return 'badge badge-warning';
      case 'TO_DO':
        return 'badge badge-info';
      default:
        return 'badge badge-default';
    }
  }
}
