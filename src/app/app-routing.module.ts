import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmployeeListComponent } from './employee-list/employee-list.component';
import { DepartmentComponent } from './department/department.component';
import { EmployeeComponent } from './employee/employee.component';
import { FinancialComponent } from './financial/financial.component';
import { HomeComponent } from './home/home.component';

const routes: Routes = [
 
  {
    path: "employee",
    component: EmployeeListComponent,

  },
  {
    path: "home",
    component: HomeComponent,

  },
  {
    path: "department",
    component: DepartmentComponent,
  },
  {
    path: "employee",
    component: EmployeeComponent,
  },
  {
    path: "financial",
    component: FinancialComponent,
  },
  {
    path: "**",
    redirectTo:"/home",
    pathMatch:'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
