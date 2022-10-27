import { Component, OnInit } from '@angular/core';
import { HttpService } from '../../shared/services/http.service';
import * as moment from 'moment';
import { differenceInCalendarDays } from 'date-fns';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-cash-remittance',
  templateUrl: './cash-remittance.component.html',
  styleUrls: ['./cash-remittance.component.css']
})
export class CashRemittanceComponent implements OnInit {
unsubscribeList = { 'branchId': null }
searchValue:any;
page:any;
globalPageSize: any ;
status:any;

  api_loader ={
    "listLoader":false,
    "buttonLoader" : false
  }
  total_count:any;
  tableData:any = []

  dateFilterValues : any;
  distributorFilter : any;
  globalBranchData:any;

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

constructor(private formBuilder: FormBuilder,private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }

  ngOnInit(): void {
    this.page=1;
    this.globalPageSize=30;
    
    this.unsubscribeList['branchId'] =  this.global.globalBranchData.subscribe((res:any)=>{
      if (res) {
        this.globalBranchData = res;
        this.getCashRemittanceList();
      }
      else if(res == 0 || res == ''){
        this.globalBranchData = null
        this.getCashRemittanceList();
      }
    })
  }
   getCashRemittanceList(tableFilter?){
    // this.total_count=this.tableData.length;
    this.api_loader["listLoader"]=true;
    let data = new FormData();
    if(this.globalBranchData){
      data.append('branch',this.globalBranchData);
    }
    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;
      data.append('page', this.page)
      data.append('limit', this.globalPageSize)
    }
    else {
      data.append('page', this.page)
      data.append('limit', this.globalPageSize)
    }
    if (this.dateFilterValues?.length > 0) {
      data.append('start_date', moment(this.dateFilterValues[0]).format("YYYY-MM-DD"))
      data.append('end_date', moment(this.dateFilterValues[1]).format("YYYY-MM-DD"))
    }
    if (this.searchValue) {
      this.page = 1;
      data.append('page', this.page)
      data.append('search_param', this.searchValue)
    }
    if(this.status){
      data.append('remittance_status', this.status)
    }
    if(this.distributorFilter){
      data.append('distributor_firm',this.distributorFilter);
    }
    this.http.getCashRemittanceList(data).subscribe((res:any)=>{
      if(res?.success){
        this.tableData = res?.data;
        this.total_count = res?.total_count
        this.api_loader["listLoader"]=false;
      }else{
        this.api_loader["listLoader"]=false;
      }
    },(err)=>{
      this.api_loader["listLoader"]=false;
      return;
    })
   }

   resetFilters() {
    this.page=1;
    this.globalPageSize=30;
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null;
    this.distributorFilter=null;
    this.getCashRemittanceList();
  }

//////MODAl-approve///
buttonName : string ;
titleName : string;
approveModal:boolean=false;
rejectModal:boolean=false;
loansModal:boolean=false;
remarksModal:boolean = false;
// remarks="lorem ipsum dollar emit tret hloren hio lorem "
loanData =[];
handleCancel(){
  if(this.tabId==0){
  this.remittanceApproveForm.reset();
  } else if(this.tabId==1){
  this.remittanceRejectForm.reset();
  }
  this.approveModal=false;
  this.rejectModal=false;
  this.loansModal=false;
  this.remarksModal=false;
}
remittanceApproveForm : FormGroup; 
remittanceRejectForm : FormGroup;
remarksViewForm : FormGroup;
modalId : any;
totalAmount : any;
tabId:any;
count:any;
openModal(amount,id,ct){
  // console.log(amount);
  this.tabId=0;
  this.approveModal=true;
  this.totalAmount=amount;
  this.modalId=id;
  this.count=ct;
  this.titleName="Approve Cash Remittance";
  this.buttonName="Approve";
  
  this.remittanceApproveForm = this.formBuilder.group({
    // amount: [null, [Validators.required, Validators.pattern("^[0-9.]*$"), Validators.max(this.eligibleLoanAmount)]],
    remarks: [null, [Validators.required]],
  })
}
openRejectModal(id){
  this.tabId=1;
  this.approveModal=true;
  this.modalId=id;
  this.titleName = "Reject Cash Remittance";
  this.buttonName="Reject";
  
  this.remittanceRejectForm=this.formBuilder.group({
    remarks: [null,[Validators.required]],
  })
}
remarks="";
openRemarksModel(rem){
  // console.log(remarks);
  this.remarks=rem;
  this.remarksModal=true;
  this.remarksViewForm=this.formBuilder.group({
    remark: [this.remarks,[Validators.required]],
  })
  this.remarksViewForm.setValue({'remark': this.remarks});
  
}
openLoansModal(data){
  this.loansModal=true;
  this.loanData=data;
}
handleOk(){
  this.api_loader['buttonLoader']=true;
  if(this.tabId==0){
  let formData = new FormData();
  formData.append("remittance_pk",this.modalId);
  formData.append("remarks",this.remittanceApproveForm.get("remarks").value);
  this.http.cashRemittanceApprove(formData).subscribe((res:any)=>{
      if(res?.success){
        this.message.success(res?.message);
        this.remittanceApproveForm.reset();
        this.api_loader['buttonLoader']=false;
        this.approveModal=false;
        this.tabId=-1;
        this.getCashRemittanceList();
      }else{
       this.message.error(res?.message);
       this.api_loader['buttonLoader']=false;
       this.remittanceApproveForm.reset();
       this.approveModal=false;
       this.tabId=-1;
      }
  })
} else if(this.tabId==1){
  let formData = new FormData();
  formData.append("remittance_pk",this.modalId);
  formData.append("remarks",this.remittanceRejectForm.get("remarks").value);
  this.http.cashRemittanceReject(formData).subscribe((res:any)=>{
      if(res?.success){
        this.message.success(res?.message);
        this.remittanceRejectForm.reset();
        this.api_loader['buttonLoader']=false;
        this.approveModal=false;
        this.getCashRemittanceList();
        this.tabId=-1;
      } else{
       this.message.error(res?.message);
       this.remittanceRejectForm.reset();
       this.api_loader['buttonLoader']=false;
       this.approveModal=false;
       this.tabId=-1;
      }
  })
}
}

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

ngOnDestroy(): void {
  this.unsubscribeList['branchId']?.unsubscribe()
}
}
