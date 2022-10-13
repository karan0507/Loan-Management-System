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
  loanAmountForm: any;
  NumOfloanForm: any;
  ngOnInit(): void {
   
   
  }

  formValue:number;
  openModal(formValue) {
    this.isModalOpen=true;
    this.formValue=formValue
    if(formValue==1){
      this.loanAmountForm = this.formBuilder.group({
        currentLoanAmount: [null, [Validators.required, Validators.pattern("^[0-9]*$")]],
        newLoanAmount: [null, [Validators.required, Validators.pattern("^[0-9]*$")]],
      });
    }
    else{
      this.NumOfloanForm = this.formBuilder.group({
        currentNumOFLoan: [null, [Validators.required, Validators.pattern("^[0-9]*$")]],
        newNumOFLoan: [null, [Validators.required, Validators.pattern("^[0-9]*$")]],
      });
    }
  }

  handlecancel() {
    this.isModalOpen = false;
  }

  onSave() {
    this.isOkLoading = true;
  }
}
