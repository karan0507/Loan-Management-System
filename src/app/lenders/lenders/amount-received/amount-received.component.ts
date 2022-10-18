import { Component, Input, OnInit } from '@angular/core';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
import { Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { differenceInCalendarDays } from 'date-fns';

@Component({
  selector: 'app-amount-received',
  templateUrl: './amount-received.component.html',
  styleUrls: ['./amount-received.component.css']
})
export class AmountReceivedComponent implements OnInit {
  disabledDate = (current: Date): boolean =>
  // Can not select days before today and today
  differenceInCalendarDays(current, new Date()) > 0;
  @Input() isUpdateAmountModalOpen:boolean;
  @Input() amountDetails:any;
  @Input() api_call_loader:any;
  @Output() closeModal= new EventEmitter<any>();
  @Output() addAmount= new EventEmitter<any>();
  constructor(private http:HttpService, public global: GlobalServicesService, private message: NzMessageService, private fb: FormBuilder) { }

  addAmountForm:FormGroup;
  amountText:any;
  ngOnInit(): void {
    this.addAmountForm = this.fb.group({
      date: ['', [Validators.required]],
      amount: ['', [Validators.required, Validators.pattern("^[0-9.]*$")]],
      transactionNum: ['', [Validators.required]],
      remark: ['', [Validators.required]],
    })
  }

  onCancel(){
    this.addAmountForm.reset();
    let data= {
      modal: false,
    }
    this.closeModal.emit(data);
  }

  isOkLoading: boolean = false;
  handleOk(id): void {
    this.isOkLoading = true;
    let formData = new FormData();
    formData.append('received_date', this.formatDate(this.addAmountForm.get('date').value));
    formData.append('amount', this.addAmountForm.get('amount').value);
    formData.append('remarks', this.addAmountForm.get('remark').value);
    formData.append('transaction_number', this.addAmountForm.get('transactionNum').value);
    formData.append('lender_id', id);

    this.http.updateAmount(formData).subscribe(res=>{
      if(res?.success){
        this.isOkLoading=false;
        this.addAmount.emit();
        this.addAmountForm.reset();
        this.message.success(res?.message);
      }
      else{
        this.isOkLoading=false;
        this.api_call_loader['amount'] = false;
        this.message.error(res?.message);
      }
    }, err=> this.isOkLoading = false)
  }

  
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
