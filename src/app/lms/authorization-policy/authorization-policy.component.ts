import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-authorization-policy',
  templateUrl: './authorization-policy.component.html',
  styleUrls: ['./authorization-policy.component.css']
})
export class AuthorizationPolicyComponent implements OnInit {

  constructor(private formBuilder: FormBuilder, private http: HttpService, public global: GlobalServicesService, private message: NzMessageService) { }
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
  loanAmountForm: any;
  NumOfloanForm: any;
  ngOnInit(): void {
   this.getAuthorizationPolicy();
   
  }

  getAuthorizationPolicy(){
    this.http.getAuthorizationPolicy().subscribe((res:any)=>{
        if(res?.success){
           this.authTableData = res?.data;
           console.log(this.authTableData);
           this.loanAmount.text=this.authTableData[0].rule_text;
           this.loanAmount["value"]=this.authTableData[0].value;
           this.NumOfLoanPerCustomer["text"]=this.authTableData[1].rule_text;
           this.NumOfLoanPerCustomer["value"]=this.authTableData[1].value;
        }else{
          this.authTableData = res?.data;
          console.log(this.authTableData);
          
        }
    })
  }

  formValue:number;
  pk:any;
  currentamount:any;
  openModal(formValue,id,amount) {
    this.isModalOpen=true;
    this.currentamount=amount
    this.formValue=formValue
    this.pk=id;
    if(formValue==0){
      this.loanAmountForm = this.formBuilder.group({
        currentLoanAmount: [this.currentamount, [Validators.required, Validators.pattern("^[0-9]*$")]],
        newLoanAmount: [null, [Validators.required, Validators.pattern("^[0-9]*$")]],
      });
    }
    else{
      this.NumOfloanForm = this.formBuilder.group({
        currentNumOFLoan: [this.currentamount, [Validators.required, Validators.pattern("^[0-9]*$")]],
        newNumOFLoan: [null, [Validators.required, Validators.pattern("^[0-9]*$")]],
      });
    }
  }

  handlecancel() {
    this.isModalOpen = false;
    this.loanAmountForm.reset();
    this.pk=null;

  }

  onSave() {
    this.isOkLoading = true;

    if(this.formValue==0){
      let formData = new FormData();
      formData.append('authorization_pk',this.pk);
      formData.append('value', this.loanAmountForm.get('newLoanAmount').value);
      this.http.updateAuthorizationPolicyForLoan(formData).subscribe((res:any)=>{
         if(res?.success){
            this.message.success(res?.message);
            this.isOkLoading=false;
            this.loanAmountForm.reset();
            this.loanAmountForm(formData).get('newLoanAmount').clearValidators();
            this.isModalOpen=false;
            this.getAuthorizationPolicy();
         } else{
             this.message.error(res?.message);
             this.isOkLoading=false;
             this.loanAmountForm.reset();
             this.isModalOpen=false;
          
         }

      })
    } else{

    }
  }
}
