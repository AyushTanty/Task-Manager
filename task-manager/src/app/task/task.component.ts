import { Component, OnInit } from '@angular/core';
import { TaskService } from '../task.service';
import { CdkDragDrop, moveItemInArray, DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule, FormsModule, DragDropModule],
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css']
})
export class TaskComponent implements OnInit {
  tasks: any[] = [];
  filter = 'all';

  constructor(private service: TaskService) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.service.getTasks().subscribe(res => this.tasks = res);
  }

  addTask(title: string, priority: string) {
    if (!title) return;
    const tempTask = { title, priority, completed: false, _id: 'temp-' + Date.now() };
    
    // Optimistic Update
    this.tasks = [tempTask, ...this.tasks];

    this.service.addTask({ title, priority })
      .subscribe({
        next: (res: any) => {
          // Replace temp task with real task from server
          this.tasks = this.tasks.map(t => t._id === tempTask._id ? res : t);
        },
        error: () => this.loadTasks() // Revert on error
      });
  }

  toggle(task: any) {
    const originalStatus = task.completed;
    task.completed = !task.completed;
    
    this.service.updateTask(task._id, { completed: task.completed })
      .subscribe({
        error: () => {
          task.completed = originalStatus; // Revert on error
        }
      });
  }

  edit(task: any) {
    task.isEditing = true;
    task.tempTitle = task.title;
  }

  saveEdit(task: any) {
    if (!task.tempTitle) return;
    const originalTitle = task.title;
    task.title = task.tempTitle;
    task.isEditing = false;

    this.service.updateTask(task._id, { title: task.title })
      .subscribe({
        error: () => {
          task.title = originalTitle; // Revert on error
        }
      });
  }

  cancelEdit(task: any) {
    task.isEditing = false;
  }

  delete(id: string) {
    const originalTasks = [...this.tasks];
    // Optimistic Update
    this.tasks = this.tasks.filter(t => t._id !== id);

    this.service.deleteTask(id).subscribe({
      error: () => this.tasks = originalTasks // Revert on error
    });
  }

  drop(event: CdkDragDrop<any[]>) {
    moveItemInArray(this.tasks, event.previousIndex, event.currentIndex);
  }

  get filteredTasks() {
    if (this.filter === 'completed') return this.tasks.filter(t => t.completed);
    if (this.filter === 'pending') return this.tasks.filter(t => !t.completed);
    return this.tasks;
  }
}