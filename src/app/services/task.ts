import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Task } from '../models/task';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  // Internal task array stored in memory
  private tasks: Task[] = [];

  // BehaviorSubject used to emit task updates
  private tasksSubject = new BehaviorSubject<Task[]>(this.tasks);

  // Observable stream for components
  tasks$ = this.tasksSubject.asObservable();

  constructor() {}

  // Add a new task
  addTask(task: Task) {
    this.tasks.push(task);
    this.tasksSubject.next(this.tasks);
  }

  // Toggle completion status
  toggleTask(task: Task) {
    task.completed = !task.completed;
    this.tasksSubject.next(this.tasks);
  }
}