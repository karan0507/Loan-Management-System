import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-lender',
  templateUrl: './add-lender.component.html',
  styleUrls: ['./add-lender.component.css']
})
export class AddLenderComponent implements OnInit {

  addLenderForm: FormGroup;

  constructor(private fb: FormBuilder) { 
  }

  ngOnInit(): void {
    this.addLenderForm = this.fb.group({
      nbfcName: ['', [Validators.required]],
      addressLine1: ['', [Validators.required]],
      addressLine2: ['', [Validators.required]],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      pinCode: ['', [Validators.required]],
      displayName: ['', [Validators.required]],
      contactNum: ['', [Validators.required]],
      personal: this.fb.group({
        name: ['', [Validators.required]],
        phoneNum: ['', [Validators.required]],
        email: ['', [Validators.required, Validators.email]],
      }),
      bank: this.fb.group({
        bankName: ['', [Validators.required]],
        acNum: ['', [Validators.required]],
        ifscCode: ['', [Validators.required]],
        branch: ['', [Validators.required]],
        upiID: ['', [Validators.required]],
      }),
      kyc: this.fb.group({
        aadharNum: ['', [Validators.required]],
      }),
      other: this.fb.group({
        totalCommit: ['', [Validators.required]],
        fldg: ['', [Validators.required]],
        roiUtilized: ['', [Validators.required]],
        roiUnUtilized: ['', [Validators.required]],
      }),
    });
  }

  isConfirmLoading = false;

  handleOk(): void {
    this.isConfirmLoading = true;
    setTimeout(() => {
      this.isConfirmLoading = false;
    }, 1000);
  }

  submitForm(): void {
    console.log('submit', this.addLenderForm.value);
  }

  resetForm(e: MouseEvent): void {
    e.preventDefault();
    this.addLenderForm.reset();
    for (const key in this.addLenderForm.controls) {
      if (this.addLenderForm.controls.hasOwnProperty(key)) {
        this.addLenderForm.controls[key].markAsPristine();
        this.addLenderForm.controls[key].updateValueAndValidity();
      }
    }
  }

}
