import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { promise } from 'protractor';
import { HttpService } from 'src/app/shared/services/http.service';
import { differenceInCalendarDays } from 'date-fns/esm';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { Data } from '@angular/router';
import * as moment from 'moment';

@Component({
  selector: 'app-collaterals',
  templateUrl: './collaterals.component.html',
  styleUrls: ['./collaterals.component.css']
})
export class CollateralsComponent implements OnInit {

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


  // collatralsList: any = [
  //   {id:1,name:'Rohit', firm_name:'PGNP',uid:'0231',no_of_peices:'9',gross_weight:'10',net_weight:'11',purity:'100',loan_rate:'209230',asset_value:'8,32,100',computed_value:'32122',current_value:'643311', pure_gold:'10',sr_no:'02122',gold_price:'52121',collateral_status:'Active', vault:'Vault 1'},
  //   {id:2,name:'Vian', firm_name:'PGNP',uid:'0631',no_of_peices:'4',gross_weight:'10',net_weight:'11',purity:'100',loan_rate:'209230',asset_value:'8,32,100',computed_value:'32122',current_value:'643311', pure_gold:'10',sr_no:'02123',gold_price:'56121',collateral_status:'Active', vault:'Vault 2'},
  //   {id:3,name:'Rihan', firm_name:'PGNP',uid:'0233',no_of_peices:'6',gross_weight:'10',net_weight:'11',purity:'100',loan_rate:'209230',asset_value:'8,32,100',computed_value:'32122',current_value:'643311', pure_gold:'10',sr_no:'02124',gold_price:'42121',collateral_status:'Active', vault:'Vault 5'},
  //   {id:4,name:'Gohan', firm_name:'PGNP',uid:'0731',no_of_peices:'2',gross_weight:'10',net_weight:'11',purity:'100',loan_rate:'209230',asset_value:'8,32,100',computed_value:'32122',current_value:'643311', pure_gold:'10',sr_no:'02125',gold_price:'55121',collateral_status:'Active', vault:'Vault 6'},
  //   {id:5,name:'Vansh', firm_name:'PGNP',uid:'0831',no_of_peices:'7',gross_weight:'10',net_weight:'11',purity:'100',loan_rate:'209230',asset_value:'8,32,100',computed_value:'32122',current_value:'643311', pure_gold:'10',sr_no:'02126',gold_price:'52121',collateral_status:'Active', vault:'Vault 3'}
  // ];

 
  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.getCollatralsList()
  } 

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
      data['search'] = this.searchValue
    }
    if (this.dateFilterValues) {
      data['start_date'] = moment(this.dateFilterValues[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.dateFilterValues[1]).format("YYYY-MM-DD")
    }
    if(this.distributorFilter){
      data['distributor_firm']=this.distributorFilter;
    }
    if(this.vaultsFilter){
      data['vault']=this.vaultsFilter;
    }
    if(this.status){
      data['status']=this.status;
    }
    this.api_call_loader['listLoader'] = true;
    this.http.getCollateralsList(data).subscribe((res: any) => {
      if (res?.success) {
        this.total_count = res?.data.total_count;
        this.collatralsList = res?.data.results;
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
    this.http.getDistributorsList().subscribe((res:any)=>{
      if (res?.success) {
        this.distributors = res?.data?.results;
      } else {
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
}
