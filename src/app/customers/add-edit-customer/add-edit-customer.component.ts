import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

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
  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {

    this.customerForm = this.fb.group({
      full_name: [null],
      firm_name: [null],
      adddr_1: [null],
      addr_2: [null],
      city: [null],
      state: [null],
      pincode: [null],
      phone_no: [null],
      email: [null],
      alt_phone_no: [null],
      bank_name: [null],
      ac_number: [null],
      ifsc_code: [null],
      branch: [null],
      upi_id: [null],
      aadhar_no: [null],
      addr_proof: [null],
      id_proof: [null],
    })
  }

}
