import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-edit-customer',
  templateUrl: './add-edit-customer.component.html',
  styleUrls: ['./add-edit-customer.component.css']
})
export class AddEditCustomerComponent implements OnInit {
  customerForm: FormGroup
  firmNameList: any = []
  addr_proof_list: any = []
  id_proof_list: any = []
  isEdit: boolean = false;
  _currCustomerId: any
  constructor(private fb: FormBuilder, private http: HttpService, public global: GlobalServicesService, private message: NzMessageService,
    private acroute: ActivatedRoute, private route: Router) { }
  states: any;
  ngOnInit(): void {

    this.customerForm = this.fb.group({
      full_name: [null, [Validators.required]],
      firm_name: [null, [Validators.required]],
      adddr_1: [null, [Validators.required]],
      addr_2: [null, [Validators.required]],
      city: [null, [Validators.required]],
      state: [null, [Validators.required]],
      pincode: [null, [Validators.required]],
      phone_no: [null, [Validators.required]],
      email: ['', [Validators.required, Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-z]{2,4}$")],],
      alt_phone_no: [null, [Validators.required]],
      bank_name: [null, [Validators.required]],
      ac_number: [null, [Validators.required]],
      ifsc_code: [null, [Validators.required]],
      branch: [null, [Validators.required]],
      upi_id: [null, [Validators.required]],
      aadhar_no: [null, [Validators.required]],
      addr_proof: [null, [Validators.required]],
      id_proof: [null, [Validators.required]],
    })

    this.acroute.queryParams.subscribe((res: any) => {
      if (res['id']) {
        this._currCustomerId = res['id'];
        this.isEdit = true
      }
    })
  }

  getStates() {
    this.http.getStates().subscribe((res: any) => {
      if (res?.success) {
        this.states = res?.data
      } else {
        this.message.error(res?.message)
      }
    })
  }

  submitCustomerDetails(data, type?) {
    if (this.isEdit) {
      let formData = new FormData
      formData.append('customer_id',this._currCustomerId)
      formData.append('full_name', this.customerForm.get('full_name').value);
      formData.append('firm_name', this.customerForm.get('firm_name').value);
      formData.append('adddr_1', this.customerForm.get('adddr_1').value);
      formData.append('addr_2', this.customerForm.get('addr_2').value);
      formData.append('city', this.customerForm.get('city').value);
      formData.append('state', this.customerForm.get('state').value)
      formData.append('pincode', this.customerForm.get('pincode').value)
      formData.append('email', this.customerForm.get('email').value)
      formData.append('phone_no', this.customerForm.get('phone_no').value)
      this.http.addEditCustomerDetails(formData).subscribe((res: any) => {
        if(res?.success){

        }else{
          this.message.error(res?.message)
        }
      })
     } else {
      let formData = new FormData
      formData.append('full_name', this.customerForm.get('full_name').value);
      formData.append('firm_name', this.customerForm.get('firm_name').value);
      formData.append('adddr_1', this.customerForm.get('adddr_1').value);
      formData.append('addr_2', this.customerForm.get('addr_2').value);
      formData.append('city', this.customerForm.get('city').value);
      formData.append('state', this.customerForm.get('state').value)
      formData.append('pincode', this.customerForm.get('pincode').value)
      formData.append('email', this.customerForm.get('email').value)
      formData.append('phone_no', this.customerForm.get('phone_no').value)
      this.http.addEditCustomerDetails(formData).subscribe((res: any) => {
        if(res?.success){

        }else{
          this.message.error(res?.message)
        }
      })
    }
  }

}
