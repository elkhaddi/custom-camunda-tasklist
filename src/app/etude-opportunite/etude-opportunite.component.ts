import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TaskServiceService } from '../services/task-service.service';
import { Router } from '@angular/router';
import { VariableMapper } from '../utils/VariableMapper';
import { tap } from 'rxjs';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-etude-opportunite',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './etude-opportunite.component.html',
  styleUrl: './etude-opportunite.component.css'
})
export class EtudeOpportuniteComponent implements OnInit{
  etudeOpportuniteForm!:FormGroup;
  taskId!: string;

  constructor(
    private formBuilder: FormBuilder, 
    private taskService:TaskServiceService,
    private router: Router,
    private notificationService:NotificationService
  ){
    this.taskId = this.taskId = this.router.getCurrentNavigation()?.extras.state?.['id'];
  }
  ngOnInit(): void {
    this.etudeOpportuniteForm = this.formBuilder.group(
      {
        estConcluante: [null],
        commentaire: [null]
      }
    );
  }

  onSubmit():void {
    this.taskService.completeTask(this.etudeOpportuniteForm.value,this.taskId).subscribe();
  }

}
