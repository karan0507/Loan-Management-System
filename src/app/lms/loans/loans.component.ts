import { Component, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-loans',
  templateUrl: './loans.component.html',
  styleUrls: ['./loans.component.css']
})
export class LoansComponent implements OnInit {

  loansList = [
    {
    "userId":"rirani",
    "jobTitleName":"Developer",
    "firstName":"Romin",
    "lastName":"Irani",
    "preferredFullName":"Romin Irani",
    "employeeCode":"E1",
    "region":"CA",
    "phoneNumber":"408-1234567",
    "emailAddress":"romin.k.irani@gmail.com"
    },
  ]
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


  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.getLoansList()
  }

  getLoansList(tableFilter?) {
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

    this.http.getLMSLoansList().subscribe((res: any) => {
      if (res?.success) {
        this.loansList = res?.data
        this.api_call_loader['listLoader'] = false
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false
      }
    })
  }

  resetFilters() {
    this.searchValue = null;
    this.page = 1;
  }
  
  //modal
  deleteModalOpen: boolean = false;
}
