import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-branches',
  templateUrl: './branches.component.html',
  styleUrls: ['./branches.component.css']
})
export class BranchesComponent implements OnInit {

  constructor(private http: HttpService, private message: NzMessageService) { }
  // modal
  isDeleteModalOpen: boolean = false;
  isOkLoading: boolean = false;

  // loader
  api_call_loader = {
    'listLoader': false,
    'button': false
  }

  //  Table attributes
  page: any = 1;
  globalPageSize: any = '30';
  total_count: any
  searchValue: any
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

    if (this.dateFilterValues) {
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
        this.branchList = res?.data?.results
        this.total_count = res?.data?.total_count
        this.api_call_loader['listLoader'] = false
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false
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
  onMakeActiveInactive(id) {
    this.http.makeBranchActiveInactive(id).subscribe(res => {
      if (res?.success) {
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
}
