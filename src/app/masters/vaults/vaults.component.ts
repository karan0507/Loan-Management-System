import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Data } from '@angular/router';
import { differenceInCalendarDays } from 'date-fns';
import * as FileSaver from 'file-saver';
import * as moment from 'moment';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-vaults',
  templateUrl: './vaults.component.html',
  styleUrls: ['./vaults.component.css']
})
export class VaultsComponent implements OnInit {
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
  constructor(private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }
  // modal
  isDeleteModalOpen: boolean = false;
  isModalOpen: boolean = false;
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
  _currentId: any
  globalBranchData: any;
  // Checked:
  checked: boolean = false;
  indeterminate: boolean = false;
  listOfCurrentPageData: readonly Data[] = [];
  setOfCheckedId = new Set<number>();
  lenderId: any;

  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    // this.getVaultsList()

    this.global.globalBranchData.subscribe((res: any) => {
      if (res) {
        this.globalBranchData = res;
        this.getVaultsList();
      }
      else if (res == 0 || res == '') {
        this.globalBranchData = null
        this.getVaultsList();
      }
    })
  }

  isExportLoading : boolean = false;
  getVaultsList(tableFilter?, type?) {
    
    let data = {}
    if (this.globalBranchData) {
      data['branch'] = this.globalBranchData;
    }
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
    if (this.lenderId) {
      data['page'] = 1;
      data['lender'] = this.lenderId;
    }

    if (type == 'exportValuts') {
      data['export_excel'] = 'True';
      this.isExportLoading = true
    }else{
      this.api_call_loader['listLoader'] = true;
    }
    this.http.getVaultList(data).subscribe((res: any) => {
      if (res?.success) {
        if(type == 'exportValuts'){
          FileSaver.saveAs(res.data, 'Vaults.csv');
          this.message.success('Vaults Data exported Successfully');
          this.isExportLoading = false
         }else{
          this.vaultsList = res?.data?.results
        this.total_count = res?.data?.total_count
        this.api_call_loader['listLoader'] = false
         }
        
      } else {
        this.message.error(res?.message);
        this.isExportLoading = false
        this.api_call_loader['listLoader'] = false
      }
    })
  }

  // reset all filters
  resetFilters() {
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null;
    this.lenderId = null;
    this.getVaultsList();
  }

  //delete modal
  vaultId: number;
  vaults_code: string;
  openDeleteModal(id: number, vaults_code: string) {
    this.vaultId = id;
    this.isDeleteModalOpen = true;
    this.vaults_code = vaults_code;
  }
  closeDeleteModal(id: number) {
    this.vaultId = null;
    this.isDeleteModalOpen = false;
  }

  // delete 
  onDelete() {
    this.isOkLoading = true;
    this.http.deleteVault(this.vaultId).subscribe((res: any) => {
      if (res?.success) {
        this.isOkLoading = false;
        this.isDeleteModalOpen = false;
        this.vaultId = null;
        this.message.success(res?.message);
        this.getVaultsList();
      } else {
        this.message.error(res?.message);
        this.isOkLoading = false;
      }
    })
  }


  // date Format
  dateFilterValues: any;

  //filter by
  status: any;
  isLoading: boolean = false;
  //getLenders
  lendersList: any[] = [];
  getLendersList() {
    this.isLoading = true;
    this.http.getParentLendersList(null).subscribe(res => {
      if (res?.success) {
        this.isLoading = false;
        this.lendersList = res?.data?.results;
      } else {
        this.isLoading = false;
        this.message.error(res?.message);
      }
    })
  }

  // Table Dropdowns functions
  expandSet = new Set<number>();
  onExpandChange(id: number, checked: boolean, index?): void {

    if (checked) {
      this.expandSet.add(id);
      // this.getIdWiseData(this._currentId = id, index);
    } else {
      this.expandSet.delete(id);
    }
  }

  updateCheckedSet(id: number, checked: boolean): void {
    if (checked) {
      this.setOfCheckedId.add(id);
    } else {
      this.setOfCheckedId.delete(id);
    }
  }

  onCurrentPageDataChange(listOfCurrentPageData: Data[]): void {
    this.listOfCurrentPageData = listOfCurrentPageData;
    this.refreshCheckedStatus();
  }

  onItemChecked(id: number, checked: boolean): void {
    this.updateCheckedSet(id, checked);
    this.refreshCheckedStatus();
  }

  onAllChecked(checked: boolean): void {
    this.listOfCurrentPageData
      .filter(({ disabled }) => !disabled)
      .forEach(({ id }) => this.updateCheckedSet(id, checked));
    this.refreshCheckedStatus();
  }

  refreshCheckedStatus(): void {
    const listOfEnabledData = this.listOfCurrentPageData.filter(({ disabled }) => !disabled);
    this.checked = listOfEnabledData.every(({ id }) => this.setOfCheckedId.has(id));
    this.indeterminate = listOfEnabledData.some(({ id }) => this.setOfCheckedId.has(id)) && !this.checked;
  }



}