import { Component } from '@angular/core';
import { TaskService } from '../../services/task';
import { Observable } from 'rxjs';
import { Task } from '../../models/task';
import { CommonModule } from '@angular/common';
import { TruncatePipe } from '../../pipes/truncate-pipe';
import { HighlightPriorityDirective } from '../../directives/highlight-priority';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, TruncatePipe, HighlightPriorityDirective],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css']
})
export class TaskListComponent {

  tasks$: Observable<Task[]>;

  constructor(private taskService: TaskService) {
    this.tasks$ = this.taskService.tasks$;
  }

  toggle(task: Task) {
    this.taskService.toggleTask(task);
  }
}