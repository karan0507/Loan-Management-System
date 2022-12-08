import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-authorization-policy',
  templateUrl: './authorization-policy.component.html',
  styleUrls: ['./authorization-policy.component.css']
})
export class AuthorizationPolicyComponent implements OnInit {
  Math:any;

  constructor(private formBuilder: FormBuilder, private http: HttpService, public global: GlobalServicesService, private message: NzMessageService) { 
    this.Math=Math;
  }
  //modal
  isModalOpen: boolean = false;
  isOkLoading: boolean;
  loanAmount:any={
    "text" :"",
    "value" : ""
  };
  NumOfLoanPerCustomer:any={
    "text" : "",
    "value" : ""
  };
  authTableData:any;
  authorizationForm: FormGroup;
  NumOfloanForm: any;
  percentageLoanform:any;
  api_loader={listLoader : false};

  ngOnInit(): void {
   this.getAuthorizationPolicy();
  }

  getAuthorizationPolicy(){
    this.api_loader['listLoader']=true;
    this.http.getAuthorizationPolicy().subscribe((res:any)=>{
        if(res?.success){
          this.api_loader['listLoader']=false;
           this.authTableData = res?.data;
          //  console.log(this.authTableData);
           this.loanAmount.text=this.authTableData[0].rule_text;
           this.loanAmount["value"]=this.authTableData[0].value;
           this.NumOfLoanPerCustomer["text"]=this.authTableData[1].rule_text;
           this.NumOfLoanPerCustomer["value"]=this.authTableData[1].value;
        }else{
          this.api_loader['listLoader']=false;
          this.authTableData = res?.data;
          // console.log(this.authTableData);
          
        }
    })
  }

  formValue:number;
  pk:any;
  currentamount:any;
  formlabel1;
  formlabel2;
  modalTitle:any;
  openModal(formValue,id,amount,text) {
    this.isModalOpen=true;
    this.modalTitle = 'Edit ' + text;
    this.currentamount = amount
    this.formValue = formValue
    this.pk=id;
   
      this.formlabel1="Current " + text;
      this.formlabel2="New " + text;
      this.authorizationForm = this.formBuilder.group({
        currentLoanAmount: [this.currentamount],
        newLoanAmount: [null, [Validators.required, Validators.pattern("^[0-9.]*$")]],
      });
    
  }

  handlecancel() {
    this.isModalOpen = false;
    this.authorizationForm.reset();
    this.pk=null;
    this.isOkLoading=false;

  }

  onSave() {
    this.isOkLoading = true;
    let formData = new FormData();
    formData.append('authorization_pk',this.pk);
    formData.append('value', this.authorizationForm.get('newLoanAmount').value);
    this.http.updateAuthorizationPolicyForLoan(formData).subscribe((res:any)=>{
       if(res?.success){
          this.message.success(res?.message);
          this.isOkLoading=false;
          this.isModalOpen=false;
          this.getAuthorizationPolicy();
          this.authorizationForm.reset();
          this.authorizationForm.get('newLoanAmount').clearValidators();
       } else{
           this.message.error(res?.message);
           this.isOkLoading=false;
           this.authorizationForm.reset();
           this.isModalOpen=false;
       }
    })
  }
}
