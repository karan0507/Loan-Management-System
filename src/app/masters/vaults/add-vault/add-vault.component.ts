import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-vault',
  templateUrl: './add-vault.component.html',
  styleUrls: ['./add-vault.component.css']
})
export class AddVaultComponent implements OnInit {

  
  addVaultForm: FormGroup;

  constructor(private fb: FormBuilder) { 
  }

  ngOnInit(): void {
    this.addVaultForm = this.fb.group({
      branchName: ['', [Validators.required]],
      addressLine1: ['', [Validators.required]],
      addressLine2: ['', [Validators.required]],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      pinCode: ['', [Validators.required]],
      contactNum: ['', [Validators.required]],
      branchCode: ['', [Validators.required]],
      status: ['', [Validators.required]]
    });
  }

  isConfirmLoading = false;

  handleOk(): void {
    this.isConfirmLoading = true;
    setTimeout(() => {
      this.isConfirmLoading = false;
    }, 1000);
  }

  handleCancel(): void {
  }

  submitForm(): void {
    console.log('submit', this.addVaultForm.value);
  }

  resetForm(e: MouseEvent): void {
    e.preventDefault();
    this.addVaultForm.reset();
    for (const key in this.addVaultForm.controls) {
      if (this.addVaultForm.controls.hasOwnProperty(key)) {
        this.addVaultForm.controls[key].markAsPristine();
        this.addVaultForm.controls[key].updateValueAndValidity();
      }
    }
  }

}
