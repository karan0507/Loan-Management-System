import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { differenceInCalendarDays } from 'date-fns';
import * as moment from 'moment';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-drop-collateral',
  templateUrl: './drop-collateral.component.html',
  styleUrls: ['./drop-collateral.component.css']
})
export class DropCollateralComponent implements OnInit {
  isLoading: boolean = false;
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
    total_count: any ;
    searchValue: any
    collatralsList : any =[];
    distributorFilter:any;
    vaultsFilter : any;
    status : any;
    globalBranchData:any;
    currCustomer : any;
    customersList : any = []

    ngOnInit(): void {
      this.page = 1;
  
      this.globalPageSize = '30';
      this.global.globalBranchData.subscribe((res: any) => {
        if (res) {
          this.globalBranchData = res;
          this.getCollatralsList();
        }
        if (res == 0 || res == '') {
          this.globalBranchData = null
          this.getCollatralsList();
  
        }
      })
      // this.getCollatralsList()
    } 
    unsubscribeList = { 'branchId': null }
    getCollatralsList(tableFilter?) {
      this.api_call_loader['listLoader'] = true
      let data = {}
      if(this.globalBranchData){
        data['branch']=this.globalBranchData;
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
      if (this.searchValue) {
        data['page'] = 1
        data['search_param'] = this.searchValue
      }
      if (this.dateFilterValues) {
        data['from_date'] = moment(this.dateFilterValues[0]).format("YYYY-MM-DD")
        data['to_date'] = moment(this.dateFilterValues[1]).format("YYYY-MM-DD")
      }
      if(this.distributorFilter){
        data['distributor_firm']=this.distributorFilter;
      }
      if(this.currCustomer){
        data['customer_id']=this.currCustomer;
      }
      if(this.status){
        data['status_id']=this.status;
      }
      data['delivery_type'] = "DROP"
      this.api_call_loader['listLoader'] = true;
      this.http.getDeliveryListPickDrop(data).subscribe((res: any) => {
        if (res?.success) {
          this.total_count = res?.total_count;
          this.collatralsList = res?.data;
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
      this.page = 1;
      this.searchValue = null;
      this.vaultsFilter=null;
      this.distributorFilter=null;
      this.page = 1;
      this.globalPageSize=30
      this.getCollatralsList();
    }
    
  
    public noWhitespaceValidator(control: FormControl) {
      const isWhitespace = (control.value || '').trim().length === 0;
      const isValid = !isWhitespace;
      return isValid ? null : { 'whitespace': true };
    }
    
    // get distributors
    distributors:any[];
    getDistributors(){
      this.isLoading = true;
      this.http.getDistributorsList().subscribe((res:any)=>{
        if (res?.success) {
          this.isLoading = false;
          this.distributors = res?.data?.results;
        } else {
          this.isLoading = false;
          this.message.error(res?.message);
        }
      })
    }
  
    // get vaults
    vaults : any[]
    getVaults(){
      this.http.getVaultList(null).subscribe((res)=>{
       if(res?.success){
        this.vaults = res?.data?.results;
       }else{
        this.message.error(res?.message);
       }
      })
    }
  
    //modal
    isVisibleImages = false;
    // isVisibleInvoice = false;
    // showModal(): void {
    //   this.isVisible = true;
    // }
    imageArray =[];
    blockImage:any;
    expandedImage : string="";
    invoiceArray =[];
    insideModal:any;
    title:any;
     
    showModalInvoice(id) : void{
      // this.isVisibleInvoice=true;
      this.title="Invoice";
      this.insideModal=false;
      this.isVisibleImages=true;
      this.fetchAdminCollateralInvoice(id);
    }
  
    showModalPhoto(id): void {
      this.title="Images";
      this.insideModal=true;
      this.isVisibleImages=true;
      this.fetchAdminCollateralPhotos(id);// this.isVisible = true;
      
    }
    onChangeImage(s){
      this.expandedImage = s;
      this.blockImage="";
     }
    closeModal(){
      this.insideModal=null;
      this.isVisibleImages=false;
      this.imageArray=[];
      this.blockImage="";
      this.expandedImage="";
      // this.isVisibleInvoice=false;
      this.invoiceArray=[];
      
      
    }
    // closeModalInvoice(data){
    //   this.isVisibleInvoice=false;
    //   this.invoiceArray=[];
      
    // }
  
    /// fetch admin photos
    fetchAdminCollateralPhotos(id){
      this.api_call_loader['button']=true;
      this.http.viewCollateralPhotos(id).subscribe((res : any)=>{
        if(res.success){
          if(res?.data){
            this.imageArray = res?.data;
            if(this.imageArray){
            this.blockImage = this.imageArray[0];}
           }
        } else{
          this.imageArray=[
            "../../../../assets/images/others/Rectangle 3590.svg",
            "../../../../assets/images/others/Rectangle 3591.svg",
            "../../../../assets/images/others/Rectangle 3592.svg",
            "../../../../assets/images/others/Rectangle 3593.svg",
            "../../../../assets/images/others/Rectangle 3594.svg",
          ]
          this.blockImage=this.imageArray[0];
          this.message.error(res.message);
          // this.isVisibleImages=false;
        }
        this.api_call_loader['button']=false;
      } 
      )
    }
    // fetch collateralInvoice
    fetchAdminCollateralInvoice(id){
      this.http.viewCollateralInvoice(id).subscribe((res : any)=>{
        if(res?.success){
        if(res?.data){
         this.invoiceArray = res?.data;
        }
      } else{
        this.invoiceArray=[
          '../../../assets/images/others/Rectangle 3501.png',
          '../../../assets/images/others/Rectangle 3502.png',
          
        ]
        this.message.error(res.message);
      }
    }
      )
    }
  // format the date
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

    getCustomers(){
      let data = { }
      data['page'] = 1;
      data['limit'] = 30
      this.isLoading = true;
        this.http.getCustomersList(data).subscribe((res:any)=>{
          if(res?.success){
            this.isLoading = false;
            this.customersList = res?.data?.results;
            } else {
              this.isLoading = false;
              this.message.error(res?.message)
            }
        })
    }
  }
  