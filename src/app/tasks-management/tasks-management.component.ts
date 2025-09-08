import { Component, OnInit } from '@angular/core';
import { TaskListComponent } from "../task-list/task-list.component";
import { Task } from '../model/task';
import { TaskServiceService } from '../services/task-service.service';

@Component({
  selector: 'app-tasks-management',
  imports: [TaskListComponent],
  templateUrl: './tasks-management.component.html',
  styleUrl: './tasks-management.component.css'
})
export class TasksManagementComponent implements OnInit{
  selectedTask!:Task;
  tasks: Task[]=[];

  constructor(private taskService:TaskServiceService){}
  
  ngOnInit(): void {
    this.taskService.getTasks().subscribe({
      next: (data) => {
        this.tasks = data.sort((a,b) => new Date(b.created).getTime() - new Date(a.created).getTime());
      },
      error: (error) => {
        console.error('Une erreur est survenue :', error);
      }
    });
  }

}
