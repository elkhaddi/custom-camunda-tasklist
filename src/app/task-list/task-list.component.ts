import { Component,Input} from '@angular/core';
import { Task } from '../model/task';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-task-list',
  imports: [
    DatePipe,
  ],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {
  @Input() taskList: Task[] = [];
  formUrl:string = '';
  constructor(private router:Router){}

  selectTask(task:Task){
    switch(task.formKey){
      case 'saisie-opportunite':
        this.formUrl = '/saisir-opportunite';
        break;
      case 'eval-opportunite':
        this.formUrl = '/eval-opportunite';
        break;
      case 'affect-pole':
        this.formUrl = '/affect-pole';
        break;
      case 'affect-division':
        this.formUrl = '/affect-division';
        break;
      case 'etude-opportunite':
        this.formUrl = '/etudier-opportunite';
        break;
      default:
        throw Error("aucune route trouvée!")

    }
    this.router.navigate([this.formUrl], { state: { id: task.id } })
  }
}
