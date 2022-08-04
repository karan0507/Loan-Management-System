import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-vaults',
  templateUrl: './vaults.component.html',
  styleUrls: ['./vaults.component.css']
})
export class VaultsComponent implements OnInit {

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
  vaultsList: any = [];


  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.getVaultsList()
  }

  getVaultsList(tableFilter?) {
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

    this.http.getVaultList(data).subscribe((res: any) => {
      if (res?.success) {
        this.vaultsList = res?.data?.results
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
    this.getVaultsList();
  }

  //delete modal
  deleteId: number;
  vaults_code: string;
  openDeleteModal(id: number, vaults_code: string) {
    this.deleteId = id;
    this.isDeleteModalOpen = true;
    this.vaults_code = vaults_code;
  }
  closeDeleteModal(id: number) {
    this.deleteId = null;
    this.isDeleteModalOpen = false;
  }

  // delete 
  onDelete() {
    this.isOkLoading = true;
    this.http.deleteVault(this.deleteId).subscribe((res: any) => {
      if (res?.success) {
        this.isOkLoading = false;
        this.isDeleteModalOpen = false;
        this.deleteId = null;
        this.message.success(res?.message);
        this.getVaultsList();
      } else {
        this.message.error(res?.message);
        this.isOkLoading = false;
      }
    })
  }

  //status toggle
  onMakeActiveInactive(id) {
    this.http.makeVaultAcitiveInactive(id).subscribe(res => {
      if (res?.success) {
        this.message.success(res?.message);
        this.getVaultsList();
      } else {
        this.message.error(res?.message);
      }

    }) 
  }


  // date Format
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
  filterByValue: any;
}