import { Component, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import * as moment from 'moment';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';

@Component({
  selector: 'app-distributors',
  templateUrl: './distributors.component.html',
  styleUrls: ['./distributors.component.css']
})
export class DistributorsComponent implements OnInit {
  //  Modal Actions
  api_call_loader = {
    'listLoader': false,
    'button': false
  }
  // Modal 
  isModalOpen: boolean = false;
  isAuthorizeUser: boolean = false
  isDeleteDistibutor: boolean = false;
  //  Table attributes
  page: any
  globalPageSize: any;
  total_count: any
  searchValue: any
  distributorsList: any = []
  globalBranchData: any;
  status: any;
  globalDateRangeFilterData: any = ''

  currentDistributorsDetail:any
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

  constructor(private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }

  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.getDistributorsList()

    this.global.globalBranchData.subscribe((res: any) => {
      if (res?.id) {
        this.globalBranchData = res;
        this.getDistributorsList();
      }
    })
  }

  handleCancel() {
    this.isAuthorizeUser = false
    this.isDeleteDistibutor = false
    this.isModalOpen = false
  }

  getDistributorsList(tableFilter?) {
    this.api_call_loader['listLoader'] = true
    let data = {}
    if (this.searchValue) {
      this.page = 1;
      data['page'] = this.page
      data['keyword'] = this.searchValue
    }
    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    } else {
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    }
    if (this.globalDateRangeFilterData) {
      moment()
      data['start_date'] = moment(this.globalDateRangeFilterData[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.globalDateRangeFilterData[1]).format("YYYY-MM-DD")
    }
    if (this.status) {
      data['status'] = this.status
    }
    this.http.getDistributorsList(data).subscribe((res: any) => {
      if (res?.success) {
        this.distributorsList = res?.data?.results
        this.total_count = res?.data?.total_count
        this.api_call_loader['listLoader'] = false
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false
      }
    })
  }

  actionMethods(data, type?){

  }

  resetFilters() {
    this.searchValue = null;
    this.globalDateRangeFilterData = null;
    this.status = null
    this.page = 1;
    this.getDistributorsList()
  }
}
