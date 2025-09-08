import { Routes } from '@angular/router';
import { TaskListComponent } from './task-list/task-list.component';
import { SaisieOpportuniteComponent } from './saisie-opportunite/saisie-opportunite.component';
import { TasksManagementComponent } from './tasks-management/tasks-management.component';
import { EvalOpportuniteComponent } from './eval-opportunite/eval-opportunite.component';
import { AffectPoleComponent } from './affect-pole/affect-pole.component';
import { AffectDivisionComponent } from './affect-division/affect-division.component';
import { EtudeOpportuniteComponent } from './etude-opportunite/etude-opportunite.component';

export const routes: Routes = [
    {
        path: 'tasklist',
        component : TaskListComponent
    },
    {
        path: '',
        component : TasksManagementComponent
    },
    {
        path: 'saisir-opportunite',
        component : SaisieOpportuniteComponent
    },
    {
        path:'eval-opportunite',
        component: EvalOpportuniteComponent
    },
    {
        path:'affect-pole',
        component: AffectPoleComponent
    },
    {
        path:'affect-division',
        component: AffectDivisionComponent
    },
    {
        path:'etudier-opportunite',
        component: EtudeOpportuniteComponent
    }
];
