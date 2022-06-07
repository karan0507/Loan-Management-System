import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-branch',
  templateUrl: './add-branch.component.html',
  styleUrls: ['./add-branch.component.css']
})
export class AddBranchComponent implements OnInit {

  addBranchForm: FormGroup;

  constructor(private fb: FormBuilder) { 
  }

  ngOnInit(): void {
    this.addBranchForm = this.fb.group({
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

  submitForm(): void {
    console.log('submit', this.addBranchForm.value);
  }

  resetForm(e: MouseEvent): void {
    e.preventDefault();
    this.addBranchForm.reset();
    for (const key in this.addBranchForm.controls) {
      if (this.addBranchForm.controls.hasOwnProperty(key)) {
        this.addBranchForm.controls[key].markAsPristine();
        this.addBranchForm.controls[key].updateValueAndValidity();
      }
    }
  }
}