import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Task } from '../model/task';
import { VariableMapper } from '../utils/VariableMapper';
import { NotificationService } from './notification.service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class TaskServiceService {

  constructor(
    private http:HttpClient,
    private notificationService: NotificationService,
    private router: Router
  ) { }

  getTasks():Observable<Task[]>{
    return this.http.get<Task[]>('/engine-rest/task');
  }

 completeTask(payload:any,taskId:string): Observable<any> {
    const requestBody = VariableMapper.mapFormValuesToVariables(payload);
    return this.http.post(`/engine-rest/task/${taskId}/complete`,requestBody).pipe(
      tap(()=> {
                  this.notificationService.show('La tâche a été terminée avec succès.');
                  this.router.navigateByUrl('')
                })
    );
  }
}
