import { Component } from '@angular/core';
import { TaskService } from '../../services/task';
import { Task } from '../../models/task';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  standalone: true,
imports: [CommonModule, FormsModule],
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.css']
})
export class TaskFormComponent {

  title = '';
  description = '';
  priority = 'Low';

  constructor(private taskService: TaskService) {}

  addTask() {

    const newTask: Task = {
      title: this.title,
      description: this.description,
      priority: this.priority,
      completed: false
    };

    this.taskService.addTask(newTask);

    // Reset fields after adding task
    this.title = '';
    this.description = '';
  }
}