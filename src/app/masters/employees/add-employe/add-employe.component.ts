import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-employe',
  templateUrl: './add-employe.component.html',
  styleUrls: ['./add-employe.component.css']
})
export class AddEmployeComponent implements OnInit {
  addEmployeeForm: FormGroup;

  constructor(private fb: FormBuilder) { 
  }

  ngOnInit(): void {
    this.addEmployeeForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      employeeCode: ['', [Validators.required]],
      associatedTeam: ['', [Validators.required]],
      designation: ['', [Validators.required]],
      role: ['', [Validators.required]],
      reportingManager: ['', [Validators.required]],
      branch: ['', [Validators.required]],
      mobileNum: ['', [Validators.required]],
      email: ['', [Validators.email, Validators.required]],
      password: ['', [Validators.required]],
      confirm: ['', [this.confirmValidator]],
      status: ['', [Validators.required]]
    });
  }

  @Input() isVisible;
  isConfirmLoading = false;

  handleOk(): void {
    this.isConfirmLoading = true;
    setTimeout(() => {
      this.isVisible = false;
      this.isConfirmLoading = false;
    }, 1000);
  }

  handleCancel(): void {
    this.isVisible = false;
  }

  submitForm(): void {
    console.log('submit', this.addEmployeeForm.value);
  }

  resetForm(e: MouseEvent): void {
    e.preventDefault();
    this.addEmployeeForm.reset();
    for (const key in this.addEmployeeForm.controls) {
      if (this.addEmployeeForm.controls.hasOwnProperty(key)) {
        this.addEmployeeForm.controls[key].markAsPristine();
        this.addEmployeeForm.controls[key].updateValueAndValidity();
      }
    }
  }

  validateConfirmPassword(): void {
    setTimeout(() => this.addEmployeeForm.controls.confirm.updateValueAndValidity());
  }

  confirmValidator = (control: FormControl): { [s: string]: boolean } => {
    if (!control.value) {
      return { error: true, required: true };
    } else if (control.value !== this.addEmployeeForm.controls.password.value) {
      return { confirm: true, error: true };
    }
    return {};
  };
}
