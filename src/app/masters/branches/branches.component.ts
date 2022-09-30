import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { differenceInCalendarDays } from 'date-fns';
import { Router } from '@angular/router';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';

@Component({
  selector: 'app-branches',
  templateUrl: './branches.component.html',
  styleUrls: ['./branches.component.css']
})
export class BranchesComponent implements OnInit {

  disabledDate = (current: Date): boolean =>
    // Can not select days before today and today
    differenceInCalendarDays(current, new Date()) > 0;
  customRanges = {
    Today: [new Date(), new Date()],
    'Last 7 days': [new Date().setDate(new Date().getDate() - 7), new Date()],
    'This Month': [new Date(new Date().getFullYear(), new Date().getMonth(), 1), new Date()],
    'Last Month': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 1), new Date(new Date().getFullYear(), new Date().getMonth(), -1, 30, 31)],
    'Last 3 Months': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 3), new Date(new Date().getFullYear(), new Date().getMonth(), -1, 30, 31)],
    'Last 6 Months': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 6), new Date(new Date().getFullYear(), new Date().getMonth(), -1, 30, 31)],
    'This Year': [new Date(new Date().getFullYear(), 0, 1), new Date()],
    // 'Last Year': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 12), new Date(new Date().getFullYear(), new Date().getMonth(), 1)],
    'Last Year': [new Date(new Date().getFullYear() - 1, 0, 1), new Date(new Date().getFullYear() - 1, 11, 31)],
    // d.setMonth(d.getMonth() - 3);
  };
  constructor(private http: HttpService, private message: NzMessageService, private router: Router, public global: GlobalServicesService) { }
  // modal
  isDeleteModalOpen: boolean = false;
  isModalOpen: boolean = false;
  isCountModalOpen: boolean = false;
  isOkLoading: boolean = false;
  switchValue: boolean = false;

  // loader
  api_call_loader = {
    'listLoader': false,
    'button': false
  }

  //  Table attributes
  page: any = 1;
  globalPageSize: any = '30';
  total_count: any;
  searchValue: string;
  searchText;
  branchList: any = [];

  //search
  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.getBranchList();
  }

  getBranchList(tableFilter?) {
    this.api_call_loader['listLoader'] = true;
    let data = {}
    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    }
    else {
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    }
    if (this.searchValue) {
      data['page'] = 1
      data['keyword'] = this.searchValue;
    }

    if (this.dateFilterValues && (this.dateFilterValues[0])) {
      let start_date = this.formatDate(this.dateFilterValues[0]);
      let end_date = this.formatDate(this.dateFilterValues[1]);
      data['page'] = 1
      data['start_date'] = start_date;
      data['end_date'] = end_date;
    }

    if (this.filterByValue) {
      data['page'] = 1
      data['status'] = this.filterByValue;
    }

    this.http.getBranchList(data).subscribe((res: any) => {
      if (res?.success) {
        this.branchList = res?.data?.results;
        this.total_count = res?.data?.total_count;
        this.api_call_loader['listLoader'] = false;
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false;
      }
    })
  }

  // reset all filters
  resetFilters() {
    this.searchValue = null;
    this.dateFilterValues = null;
    this.filterByValue = null;
    this.getBranchList();
  }

  //delete modal
  branchId: number;
  branch_code: string;
  openDeleteModal(id: number, branch_code: string) {
    this.branchId = id;
    this.isDeleteModalOpen = true;
    this.branch_code = branch_code;
  }
  closeDeleteModal(id: number) {
    this.branchId = null;
    this.isDeleteModalOpen = false;
  }
 
  // delete 
  onDelete() {
    this.isOkLoading = true;
    this.http.deleteBranch(this.branchId).subscribe((res: any) => {
      if (res?.success) {
        this.isOkLoading = false;
        this.isDeleteModalOpen = false;
        this.branchId = null;
        this.message.success(res?.message);
        this.getBranchList();
      } else {
        this.message.error(res?.message);
        this.isOkLoading = false;
      }
    })
  }

  //status toggle
  openAcDcModal(id: number) {
    this.branchId = id;
    this.isModalOpen = true;
  }
  closeAcDcModal() {
    this.branchId = null;
    this.isModalOpen = false;
  }
  onMakeActiveInactive() {
    this.api_call_loader['button'] = true;
    this.http.makeBranchActiveInactive(this.branchId).subscribe(res => {
      if (res?.success) {
        this.isModalOpen = false;
        this.branchId = null;
        this.message.success(res?.message);
        this.getBranchList();
      } else {
        this.message.error(res?.message);
      }

    })
  }

  //date filter
  dateFilterValues: any;

  formatDate(date) {
    var d = new Date(date),
      month = '' + (d.getMonth() + 1),
      day = '' + d.getDate(),
      year = d.getFullYear();

    if (month.length < 2)
      month = '0' + month;
    if (day.length < 2)
      day = '0' + day;

    return [year, month, day].join('-');
  }

  //filter by
  filterByValue:any;

  countModalTitle:string;
  isPincodeModal:boolean;
  countDataList:any[];
  branchPincodeIndex:number;
  openCountModal(index){
    this.branchPincodeIndex=index;
    this.isCountModalOpen=true;
      this.countModalTitle="Pincode Assigned"
      this.countDataList=this.branchList[this.branchPincodeIndex].pincodes_assigned;
  }

  onRedirection(i, redirectionName){
    switch (redirectionName) {
      case 'employee':
        this.global.setBranchDetails(i?.id)
        this.router.navigate(['/masters/employee'])
        break;
      case 'distributor':
        this.global.setBranchDetails(i?.id)
        this.router.navigate(['/distributors'])
        break;
      case 'customer':
        this.global.setBranchDetails(i?.id)
        this.router.navigate(['/customer'])
        break;
      case 'loan':
        this.global.setBranchDetails(i?.id)
        this.router.navigate(['/lms/loans'])
        break;
      case 'vault':
        this.global.setBranchDetails(i?.id)
        this.router.navigate(['/masters/vaults'])
        break;
    
      default:
        break;
    }
  }

}
