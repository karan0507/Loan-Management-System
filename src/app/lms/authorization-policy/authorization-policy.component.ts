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
  loanAmountForm: FormGroup;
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
  openModal(formValue,id,amount) {
    this.isModalOpen=true;
    this.currentamount=amount
    this.formValue=formValue
    this.pk=id;
    if(formValue==0){
      this.modalTitle="Edit Maximum Loan Amount"
      this.formlabel1="Current Maximum Loan Amount";
      this.formlabel2="New Maximum Loan Amount";
      this.loanAmountForm = this.formBuilder.group({
        currentLoanAmount: [this.currentamount],
        newLoanAmount: [null, [Validators.required, Validators.pattern("^[0-9.]*$")]],
      });
    } else if(formValue==2){
      this.modalTitle="Edit Maximum Percentage Of Loan Value"
      this.formlabel1="Current Percentage Of  Loan Value"
      this.formlabel2="New Percentage of Loan Value"
      this.loanAmountForm = this.formBuilder.group({
        currentLoanAmount: [this.currentamount],
        newLoanAmount: [null, [Validators.required, Validators.pattern("^[0-9.]*$")]],
      });
    }
    else{
      this.modalTitle="Edit Maximum No. Of Loans"
      this.NumOfloanForm = this.formBuilder.group({
        currentNumOFLoan: [this.currentamount],
        newNumOFLoan: ['', [Validators.required, Validators.pattern("^[0-9.]*$")]],
      });
    }
  }

  handlecancel() {
    this.isModalOpen = false;
    this.loanAmountForm.reset();
    this.pk=null;
    this.isOkLoading=false;

  }

  onSave(event) {
    this.isOkLoading = true;
    event = this.formValue
    // this.formValue = event;
    // console.log(event);
    
    if(event == 0 || event==2){
      let formData = new FormData();
      formData.append('authorization_pk',this.pk);
      formData.append('value', this.loanAmountForm.get('newLoanAmount').value);
      this.http.updateAuthorizationPolicyForLoan(formData).subscribe((res:any)=>{
         if(res?.success){
            this.message.success(res?.message);
            this.isOkLoading=false;
            this.isModalOpen=false;
            this.getAuthorizationPolicy();
            this.loanAmountForm.reset();
            this.loanAmountForm.get('newLoanAmount').clearValidators();
         } else{
             this.message.error(res?.message);
             this.isOkLoading=false;
             this.loanAmountForm.reset();
             this.isModalOpen=false;
          
         }

      })
    } else if(event == 1){

      let custFormData = new FormData();

      custFormData.append('authorization_pk',this.pk);
      custFormData.append('value', this.NumOfloanForm.get('newNumOFLoan').value);
      this.http.updateAuthorizationPolicyForLoan(custFormData).subscribe((res:any)=>{
        if(res?.success){
          this.message.success(res?.message);
          this.isOkLoading=false;
          this.isModalOpen = false;
          this.getAuthorizationPolicy();
          this.NumOfloanForm.reset();
          this.NumOfloanForm(custFormData).get('newNumOFLoan').clearValidators();  
        } else {
          this.message.error(res?.message);
          this.NumOfloanForm.reset();
          this.isModalOpen = false;

        }
      })

    }
  }
}
