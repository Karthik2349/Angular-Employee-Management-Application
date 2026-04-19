import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search'
})
export class SearchPipe implements PipeTransform {
  employeesList:any = [];

  transform(listData: Array<any>, name: any,empSearch:boolean): Array<any> {
     
    if(empSearch)
    {
    return listData.filter((emp:any) => {
      return emp.empName.toLowerCase().includes(name.toLowerCase());
    });
    
  }
if(!empSearch){
  return listData.filter((dept:any) => {
    return dept.departmentName.toLowerCase().includes(name.toLowerCase());
  });
}
return listData;

}
}
