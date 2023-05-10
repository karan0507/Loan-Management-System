import { Component,Input, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { differenceInCalendarDays } from 'date-fns/esm';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import * as moment from 'moment';
@Component({
  selector: 'app-collaterals-table',
  templateUrl: './collaterals-table.component.html',
  styleUrls: ['./collaterals-table.component.css']
})
export class CollateralsTableComponent implements OnInit {

  constructor(private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }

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



  api_call_loader = {
    'listLoader': false,
    'button': false
  }
  //  Table attributes
  dateFilterValues: any;
  page: any
  globalPageSize: any;
  total_count: any;
  searchValue: any
  collatralsList: any = [];
  // distributorFilter:any;
  // vaultsFilter : any;
  status: any;
  ngOnInit(): void {
    this.page = 1;
 
    this.globalPageSize = '30';
    this.getCollatralsList();

  }

  @Input() loanId:any;
  getCollatralsList(tableFilter?) {
    this.api_call_loader['listLoader'] = true
    let data = {}
    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    } else {
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    }
    if (this.searchValue) {
      data['page'] = 1
      data['keyword'] = this.searchValue
    }
    if (this.dateFilterValues?.length > 0) {
      data['start_date'] = moment(this.dateFilterValues[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.dateFilterValues[1]).format("YYYY-MM-DD")
    }
    if (this.status) {
      data['status_id'] = this.status;
    }
    if (this.loanId) {
      data['loan_request_id'] = this.loanId;
    }
    this.collatralsList = []
    this.http.viewLMSLoanCollaterals(data).subscribe((res: any) => {
      if (res?.success) {
        this.collatralsList = res?.data.results;
        this.total_count = res?.data.total_count;
        this.api_call_loader['listLoader'] = false
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false
      }
    })
  }

  resetFilters() {
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null
    // this.vaultsFilter=null;
    // this.distributorFilter=null;
    this.page = 1;
    this.getCollatralsList();
  }

  // get distributors
  distributors: any[];
  getDistributors() {
    this.http.getDistributorsList().subscribe((res: any) => {
      if (res?.success) {
        this.distributors = res?.data?.results;
      } else {
        this.message.error(res?.message);
      }
    })
  }

  // get vaults
  vaults: any[]
  getVaults() {
    this.http.getVaultList(null).subscribe((res) => {
      if (res?.success) {
        this.vaults = res?.data?.results;
      } else {
        this.message.error(res?.message);
      }
    })
  }

  //modal for Images :
  isVisibleImages = false;
  imageArray = [];
  expandedImage: string;
  insideModal: boolean = false;
  isInvoiceModal:boolean;
  title : any;
  isPackageImages : boolean = false;
  openImageModal(isInvoice,collateralImages, type?): void {
    if(type){
      this.isPackageImages = true
    }else{
      this.isPackageImages = false;
    }
    this.imageArray = []
    if(isInvoice){
      if(collateralImages?.length > 0){this.imageArray= collateralImages;}else{
        this.message.error('Collateral Image not found')
      }
      this.isInvoiceModal= isInvoice;
    }else{
      if(collateralImages?.length > 0){
        collateralImages.forEach(element => {
          this.imageArray.push(element)
        });
      }else{
        this.message.error('Collateral Image not found')
      }
      this.insideModal = true
      this.title = "Images"
    }
    this.isVisibleImages = true;
    this.expandedImage = this.imageArray[0]?.collateral_photo_image;
  }

  closeModal() {
    this.insideModal = false;
    this.isVisibleImages = false;
    this.imageArray = [];
    this.expandedImage = null;
  }
  openWindow(item){
    if(item?.collateral_invoice_image){
      window.open(item?.collateral_invoice_image)
    }else{
      window.open(item?.package_picture_image)
    }
    
  }
}
