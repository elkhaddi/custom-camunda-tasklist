import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { VariableMapper } from '../utils/VariableMapper';
import { TaskServiceService } from '../services/task-service.service';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-affect-pole',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './affect-pole.component.html',
  styleUrl: './affect-pole.component.css'
})
export class AffectPoleComponent implements OnInit{
  affectPoleForm!: FormGroup;
  taskId!: string

  constructor(private formBuilder:FormBuilder,
    private taskService:TaskServiceService,
    private router: Router,
    private notificationService: NotificationService
  ){
    this.taskId = this.router.getCurrentNavigation()?.extras.state?.['id'];
  }

  ngOnInit(): void {
     this.affectPoleForm = this.formBuilder.group(
      {
        dPole: [null]
      }
    );
  }

  onSubmit():void {
    this.taskService.completeTask(this.affectPoleForm.value,this.taskId).subscribe();
  }

}
