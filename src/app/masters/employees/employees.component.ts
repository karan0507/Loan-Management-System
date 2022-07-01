import { Component, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-employees',
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.css']
})
export class EmployeesComponent implements OnInit {

  constructor(private http: HttpService, private message: NzMessageService) { }
  api_call_loader = {
    'listLoader': false,
    'button': false
  }
  //  Table attributes
  page: any
  globalPageSize: any;
  total_count: any
  searchValue: any
  employeesList: any;


  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.getEmployeesList()
  }

  getEmployeesList(tableFilter?) {
    this.api_call_loader['listLoader'] = true
    let data = {}
    if (tableFilter) {
      this.page = tableFilter?.page
      this.globalPageSize = tableFilter?.globalPageSize
      data['page'] = this.page
      data['size'] = this.globalPageSize
    } else {
      data['page'] = this.page
      data['size'] = this.globalPageSize
    }
    if (this.searchValue) {
      data['page'] = 1
      data['search'] = this.searchValue
    }
this.api_call_loader['listLoader'] = false;
    // this.http.getEmployeeList().subscribe((res: any) => {
    //   if (res?.success) {
    //     this.employeesList = res?.data
    //     this.api_call_loader['listLoader'] = false
    //   } else {
    //     this.message.error(res?.message)
    //     this.api_call_loader['listLoader'] = false
    //   }
    // })
  }

  resetFilters() {
    this.searchValue = null;
    this.page = 1;
  }

  public noWhitespaceValidator(control: FormControl) {
    const isWhitespace = (control.value || '').trim().length === 0;
    const isValid = !isWhitespace;
    return isValid ? null : { 'whitespace': true };
  }

  //modal
  passwordModel: boolean;
  deleteModalOpen: boolean = false;
}
