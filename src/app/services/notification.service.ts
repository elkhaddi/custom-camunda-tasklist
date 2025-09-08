import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private notificationSubject = new Subject<string>();
  public notification$ = this.notificationSubject.asObservable();

  constructor() { }

  show(message: string, duration = 1400) {
    this.notificationSubject.next(message);
    setTimeout(() => {
      this.notificationSubject.next('');
    }, duration);
  }
}
