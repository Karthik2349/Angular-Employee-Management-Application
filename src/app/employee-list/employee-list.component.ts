import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../utils/employee.service';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {

  empData:any;
  searchData:any='';
  constructor(
    private empService: EmployeeService
  ) { }

  ngOnInit(): void {
    this.empService.getAllEmployees().subscribe((data:any)=>this.empData = data);
  }

}
