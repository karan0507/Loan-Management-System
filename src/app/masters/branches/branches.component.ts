import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { differenceInCalendarDays } from 'date-fns';
import { Router } from '@angular/router';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import * as moment from 'moment';
import * as FileSaver from 'file-saver';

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

  isExportLoading: boolean = false;
  getBranchList(tableFilter?, type?) {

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
      let start_date = moment(this.dateFilterValues[0]).format("YYYY-MM-DD")
      let end_date = moment(this.dateFilterValues[1]).format("YYYY-MM-DD")
      data['start_date'] = start_date;
      data['end_date'] = end_date;
    }

    if (this.status) {
      data['page'] = 1;
      data['status_id'] = this.status;
    }

    if (type == 'exportBranch') {
      data['export_excel'] = 'True'
      this.isExportLoading = true
    } else {
      this.api_call_loader['listLoader'] = true;
    }
    this.http.getBranchList(data).subscribe((res: any) => {
      if (res?.success) {
        if (type == 'exportBranch') {
          FileSaver.saveAs(res.data, 'Branch-list.csv');
          this.message.success('Branch Data exported Successfully');
          this.isExportLoading = false
        } else {
          this.branchList = res?.data?.results;
          this.total_count = res?.data?.total_count;
          this.api_call_loader['listLoader'] = false;
        }

      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false;
        this.isExportLoading = false
      }
    })
  }

  // reset all filters
  resetFilters() {
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null;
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



  //date filter
  dateFilterValues: any;

  //filter by
  status: any;

  countModalTitle: string;
  isPincodeModal: boolean;
  countDataList: any[];
  branchPincodeIndex: number;
  openCountModal(index) {
    this.branchPincodeIndex = index;
    this.isCountModalOpen = true;
    this.countModalTitle = "Pincode Assigned"
    this.countDataList = this.branchList[this.branchPincodeIndex].pincodes_assigned;
  }

  onRedirection(i, redirectionName) {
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
