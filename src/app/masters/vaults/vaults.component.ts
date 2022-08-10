import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Data } from '@angular/router';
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
  // Checked:
  checked: boolean = false;
  indeterminate: boolean = false;
  listOfCurrentPageData: readonly Data[] = [];
  setOfCheckedId = new Set<number>();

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

    if (this.filterByStatus) {
      data['page'] = 1
      data['status'] = this.filterByStatus;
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
  filterByStatus: any;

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