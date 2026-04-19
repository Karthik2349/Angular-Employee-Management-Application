import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DATA } from 'src/data';


@Injectable({
  providedIn: 'root'
})
export class EmployeeService {


   empData:any;
  constructor(
    private http: HttpClient
  ) { 
   

   
    //this.empData = DATA["data"];
    
  }

  getAllEmployees()
  {
      return  this.http.get("http://localhost:3000/employees");
  }
}
