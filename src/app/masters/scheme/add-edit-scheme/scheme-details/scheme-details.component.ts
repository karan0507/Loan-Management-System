import { Component, Input, OnInit } from '@angular/core';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
import { Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { differenceInCalendarDays } from 'date-fns';
import { ComponentCanDeactivate } from 'src/app/shared/interfaces/component-can-deactivate';

@Component({
  selector: 'app-scheme-details',
  templateUrl: './scheme-details.component.html',
  styleUrls: ['./scheme-details.component.css']
})
export class SchemeDetailsComponent implements OnInit, ComponentCanDeactivate {

  disabledDate = (current: Date): boolean =>
  // Can not select days before today and today
  differenceInCalendarDays(current, new Date()) > 0;
  @Input() isUpdateAmountModalOpen:boolean;
  @Input() amountDetails:any;
  @Input() api_call_loader:any;
  @Output() closeModal= new EventEmitter<any>();
  @Output() addAmount= new EventEmitter<any>();
  isDirty =false;
  constructor(private http:HttpService, public global: GlobalServicesService, private message: NzMessageService, private fb: FormBuilder) { }

  addSchemeDetailForm:FormGroup;
  amountText:any;
  canDeactivate(): boolean{
    return !this.isDirty
  };
  ngOnInit(): void {
    this.addSchemeDetailForm = this.fb.group({
      minAmount: ['', [Validators.required, Validators.pattern("^[0-9.]*$")]],
      maxAmount: ['', [Validators.required, Validators.pattern("^[0-9.]*$")]],
      tenor: ['', [Validators.required]],
      compoundedby : ['', [Validators.required]],
      roi : ['', [Validators.required, Validators.pattern("^[0-9.]*$")]],
      processingFees : ['', [Validators.required, Validators.pattern("^[0-9.]*$")]],
      valuationFees : ['', [Validators.required, Validators.pattern("^[0-9.]*$")]],
      // panelInterest : ['', [Validators.required, Validators.pattern("^[0-9.]*$")]],
      jewellerValuationFees : ['', [Validators.required, Validators.pattern("^[0-9.]*$")]],
      interest : ['', [Validators.required, Validators.pattern("^[0-9.]*$")]],
    })
  }

  onCancel(){
    this.addSchemeDetailForm.reset();
    this.closeModal.emit(false);
  }

  isOkLoading: boolean = false;
  handleOk(id): void {
    this.isDirty = false;
    this.isOkLoading = true;

    let formData = new FormData();
    formData.append('amount', this.addSchemeDetailForm.get('amount').value);
    formData.append('remarks', this.addSchemeDetailForm.get('remark').value);
    formData.append('transaction_number', this.addSchemeDetailForm.get('transactionNum').value);
    formData.append('lender_id', id);

    // this.http.updateAmount(formData).subscribe(res=>{
    //   if(res?.success){
    //     this.isOkLoading=false;
    //     this.addAmount.emit();
    //     this.addSchemeDetailForm.reset();
    //     this.message.success(res?.message);
    //   }
    //   else{
    //     this.isOkLoading=false;
    //     this.api_call_loader['amount'] = false;
    //     this.message.error(res?.message);
    //   }
    // }, err=> this.isOkLoading = false)
  }
}
