import { Component, Input, OnInit } from '@angular/core';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
import { Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-amount-received',
  templateUrl: './amount-received.component.html',
  styleUrls: ['./amount-received.component.css']
})
export class AmountReceivedComponent implements OnInit {

  @Input() isUpdateAmountModalOpen:boolean;
  @Input() amountDetails:any;
  @Input() api_call_loader:any;
  @Output() closeModal= new EventEmitter<any>();
  constructor(private http:HttpService, public global: GlobalServicesService, private fb: FormBuilder) { }

  addAmountForm:FormGroup;
  ngOnInit(): void {
    this.addAmountForm = this.fb.group({
      date: ['', [Validators.required]],
      amount: ['', [Validators.required]],
      // transactionNum: ['', [Validators.required]],
      remark: ['', [Validators.required]],
    })
  }

  onCancel(){
    let data= {
      modal: false,
    }
    this.closeModal.emit(data);
  }

  isOkLoading: boolean = false;
  handleOk(): void {
    this.isOkLoading = true;
    let formData = new FormData();
    formData.append('commitment_date', this.addAmountForm.get('date').value);
    formData.append('amount', this.addAmountForm.get('amount').value);
    formData.append('remarks', this.addAmountForm.get('remark').value);
    formData.append('lender_id', this.addAmountForm.get('state').value);
    // formData.append('address_line_2', this.addAmountForm.get('transactionNum').value);

    this.http.getAmountList
  }
}
