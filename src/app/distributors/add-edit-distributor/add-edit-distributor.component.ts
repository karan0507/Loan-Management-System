import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-edit-distributor',
  templateUrl: './add-edit-distributor.component.html',
  styleUrls: ['./add-edit-distributor.component.css']
})
export class AddEditDistributorComponent implements OnInit {
  distributorForm: FormGroup
  firmType:[]
  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.distributorForm = this.fb.group({
      firmname: [null, [Validators.required]],
      firm_type: [null, [Validators.required]],
      adddr_1: [null, [Validators.required]],
      addr_2: [null, [Validators.required]],
      city: [null, [Validators.required]],
      state: [null, [Validators.required]],
      pincode: [null, [Validators.required]],
      phone_no: [null, [Validators.required]],
      email: [null, [Validators.required]],
      bank_name: [null, [Validators.required]],
      ac_number: [null, [Validators.required]],
      ifsc_code: [null, [Validators.required]],
      branch: [null, [Validators.required]],
      daily_credit_limit: [null],
      max_appr_limit: [null]
    })
  }

}
