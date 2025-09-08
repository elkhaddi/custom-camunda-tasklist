import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TaskServiceService } from '../services/task-service.service';
import { Router } from '@angular/router';
import { VariableMapper } from '../utils/VariableMapper';
import { tap } from 'rxjs';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-affect-division',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './affect-division.component.html',
  styleUrl: './affect-division.component.css'
})
export class AffectDivisionComponent implements OnInit{
  affectDivisionForm!: FormGroup;
  taskId!: string

  constructor(private formBuilder:FormBuilder,
    private taskService:TaskServiceService,
    private router: Router,
    private notificationService: NotificationService
  ){
    this.taskId = this.router.getCurrentNavigation()?.extras.state?.['id'];
  }

  ngOnInit(): void {
     this.affectDivisionForm = this.formBuilder.group(
      {
        chefDiv: [null]
      }
    );
  }

  onSubmit():void {
    this.taskService.completeTask(this.affectDivisionForm.value,this.taskId).subscribe();
  }

}
