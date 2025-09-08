import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TaskServiceService } from '../services/task-service.service';
import { Router } from '@angular/router';
import { tap } from 'rxjs/internal/operators/tap';
import { VariableMapper } from '../utils/VariableMapper';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-saisie-opportunite',
  imports: [
    ReactiveFormsModule,
  ],
  templateUrl: './saisie-opportunite.component.html',
  styleUrl: './saisie-opportunite.component.css'
})
export class SaisieOpportuniteComponent implements OnInit{
  taskForm!: FormGroup;
  taskId!:string;


  constructor(
    private taskService:TaskServiceService, 
    private formBuilder:FormBuilder,
    private notificationService: NotificationService,
     private router: Router){
      this.taskId = this.router.getCurrentNavigation()?.extras.state?.['id'];
     }

  ngOnInit(): void {
    this.taskForm = this.formBuilder.group(
      {
        intitule: [null],
        type: [null],
        Budget: [null],
        valeurDuMarche: [null],
        concurence: [null],
        description: [null]
      }
    );
  }

  onSubmitForm():void {
    this.taskService.completeTask(this.taskForm.value,this.taskId).subscribe();
  }

}
