import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Data } from '@angular/router';
import { differenceInCalendarDays } from 'date-fns';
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
  switchValue: boolean = false;

  // loader
  api_call_loader = {
    'listLoader': false,
    'button': false
  }

  subVaultTableList : any = [
    {id:1,name:'Rohit',uid:'C-00001',no_of_peice:'4',weight:'2',serial_number:'4234234', status:'Active', collaterals:'--'},
    {id:2,name:'Ruchit',uid:'C-00001',no_of_peice:'1',weight:'6',serial_number:'4234234', status:'Inactive', collaterals:'--'},
    {id:3,name:'Rohan',uid:'C-00001',no_of_peice:'7',weight:'1',serial_number:'4234234', status:'Active',  collaterals:'--'},
    {id:4,name:'Rihan',uid:'C-00001',no_of_peice:'9',weight:'',serial_number:'4234234', status:'Inactive', collaterals:'--'}
  ]

  //  Table attributes
  page: any = 1;
  globalPageSize: any = '30';
  total_count: any
  searchValue: any
  vaultsList: any = [];
  _currentId : any
  globalBranchData: any;
  // Checked:
  checked: boolean = false;
  indeterminate: boolean = false;
  listOfCurrentPageData: readonly Data[] = [];
  setOfCheckedId = new Set<number>();
  lenderId:any;

  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.getVaultsList()

    this.global.globalBranchData.subscribe((res: any) => {
      if (res) {
        this.globalBranchData = res;
        this.getVaultsList();
      }
    })
  }

  getVaultsList(tableFilter?) {
    this.api_call_loader['listLoader'] = true;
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
      let start_date = this.formatDate(this.dateFilterValues[0]);
      let end_date = this.formatDate(this.dateFilterValues[1]);
      data['page'] = 1
      data['start_date'] = start_date;
      data['end_date'] = end_date;
    }

    if (this.filterByStatus) {
      data['page'] = 1
      data['status'] = this.filterByStatus;
    }
    if (this.lenderId) {
      data['page'] = 1
      data['lender'] = this.lenderId;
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
    this.filterByStatus = null;
    this.lenderId= null;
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

  //status toggle
   openAcDcModal(id: number) {
    this.vaultId = id;
    this.isModalOpen = true;
  }
  closeAcDcModal() {
    this.vaultId = null;
    this.isModalOpen = false;
  }
  onMakeActiveInactive() {
    this.http.makeVaultAcitiveInactive(this.vaultId).subscribe(res => {
      if (res?.success) {
        this.isModalOpen = false;
        this.vaultId = null;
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
  filterByStatus: any;

  //getLenders
  lendersList: any[] = [];
  getLendersList() {
    this.http.getChildLendersList(null).subscribe(res => {
      if (res?.success) {
        this.lendersList = res?.data?.results;
      } else {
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