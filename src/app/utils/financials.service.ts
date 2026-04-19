import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FinancialsService {

  constructor(private http:HttpClient) { }

  getAllFinancialDetails()
  {
      return  this.http.get("http://localhost:3000/financials");
  }
}
