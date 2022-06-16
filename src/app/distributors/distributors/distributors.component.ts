import { Component, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-distributors',
  templateUrl: './distributors.component.html',
  styleUrls: ['./distributors.component.css']
})
export class DistributorsComponent implements OnInit {
  //  Modal Actions
  isModalOpen: boolean = false;
  isAuthorizeUser: boolean = false
  isDeleteDistibutor: boolean = false;
  page: any
  globalPageSize: any;
  searchValue: any
  distributorsList = [
    {
      "userId": "rirani",
      "jobTitleName": "Developer",
      "firstName": "Romin",
      "lastName": "Irani",
      "preferredFullName": "Romin Irani",
      "employeeCode": "E1",
      "region": "CA",
      "phoneNumber": "408-1234567",
      "emailAddress": "romin.k.irani@gmail.com"
    },
  ]

  authorizedUserData: any = [
    {
      "userId": "rirani",
      "jobTitleName": "Developer",
      "firstName": "Romin",
      "lastName": "Irani",
      "preferredFullName": "Romin Irani",
      "employeeCode": "E1",
      "region": "CA",
      "phoneNumber": "408-1234567",
      "emailAddress": "romin.k.irani@gmail.com"
    },
  ]

  constructor(private http: HttpService, private message: NzMessageService) { }

  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.getDistributorsList()
  }

  handleCancel() {
    this.isAuthorizeUser = false
    this.isDeleteDistibutor = false
    this.isModalOpen = false
  }

  getDistributorsList(tableFilter?) {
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
   if(this.searchValue){
    data['page'] = 1
    data['search'] = this.searchValue
   }

    this.http.getDistributorsList().subscribe((res: any) => {
      if (res?.success) {
        this.distributorsList = res?.data
      } else {
        this.message.error(res?.message)
      }
    })
  }

  resetFilters() {
    this.searchValue = null;
    this.page = 1;
  }
}
