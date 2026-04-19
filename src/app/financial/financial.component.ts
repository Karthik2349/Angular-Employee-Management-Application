import { Component, OnInit } from '@angular/core';
import { Chart } from 'chart.js';
import { FinancialsService } from '../utils/financials.service';
@Component({
  selector: 'app-financial',
  templateUrl: './financial.component.html',
  styleUrls: ['./financial.component.css']
})
export class FinancialComponent implements OnInit {

  chartItems: any[] = [];
  labels = ["Loan", "Maintainence", "Welfare", "Trainings", "Miscellaneous"];
  expenditures: any[] = [];
  departments: any[] = [];

  deptExpenditures:any[] = [];
  constructor(private financials: FinancialsService,
  ) {}

  ngOnInit() {
    this.initializeData();
  }
  async initializeData() {
    await this.financials.getAllFinancialDetails().toPromise().then((data: any) => {
      this.chartItems = data;
      this.chartItems.forEach((item: any) => {
        this.expenditures.push(item?.expenditures)
        this.departments.push(item?.departmentName)

      }
      );
      this.handleChart();

    });

    // 
  }

  async handleChart() {
    this.expenditures.forEach((expenses: any, index: number) => {
     var expData: any[] = [];
    this.labels.forEach((label) => {
        expData.push(expenses[label]);
      });
    
      var sum = 0;
      expData.forEach(data=>{
       sum = sum+data;

      });

       new Chart(this.departments[index], {
        type: "bar",

        data: {
          labels: this.labels,
          datasets: [{
            label: 'My First Dataset',
            data: expData,
            backgroundColor: [
              'rgb(255, 99, 132)',
              'rgb(54, 162, 235)',
              'rgb(255, 205, 86)',
              'rgb(27, 189, 119)',
              'rgb(153, 51, 255)',

            ],

          }]
        },

        options: {
          title: {
            display: true,
            text: this.departments[index] + ' Overall Expenditure '+ sum + ' in Rs.'
          },


        },


      });
    })
  };
}






