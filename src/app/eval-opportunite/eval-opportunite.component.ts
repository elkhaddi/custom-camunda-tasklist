import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TaskServiceService } from '../services/task-service.service';
import { Router } from '@angular/router';
import { VariableMapper } from '../utils/VariableMapper';
import { tap } from 'rxjs';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-eval-opportunite',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './eval-opportunite.component.html',
  styleUrl: './eval-opportunite.component.css'
})
export class EvalOpportuniteComponent implements OnInit{
  evalOpportuniteForm!:FormGroup;
  taskId!: string;

  constructor(
    private formBuilder: FormBuilder, 
    private taskService:TaskServiceService,
    private router: Router,
    private notificationService: NotificationService
  ){
    this.taskId = this.taskId = this.router.getCurrentNavigation()?.extras.state?.['id'];
  }
  ngOnInit(): void {
    this.evalOpportuniteForm = this.formBuilder.group(
      {
        estBonneOpportunite: [null],
        commentaire: [null]
      }
    );
  }

  onSubmit():void {
    this.taskService.completeTask(this.evalOpportuniteForm.value,this.taskId).subscribe();
  }

}
