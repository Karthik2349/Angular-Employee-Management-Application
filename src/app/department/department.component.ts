import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../utils/employee.service';
import { DepartmentService } from '../utils/department.service';

@Component({
  selector: 'app-department',
  templateUrl: './department.component.html',
  styleUrls: ['./department.component.css']
})
export class DepartmentComponent implements OnInit {

  deptData: any[] = [];
  searchData: any = '';
  deptTotal: any[] = [];
  constructor(
    private deptService: DepartmentService
  ) { }

  ngOnInit(): void {
    this.deptService.getAllDepartmentData().subscribe((data: any) => {
      this.deptData = data

      this.deptData.forEach((dept) => {
        var sum = 0;
        sum = dept.Managers + dept.TechLeads + dept.Developers + dept.qa + dept.buffers;
        this.deptTotal.push(sum);
      });

    })
  }
}


