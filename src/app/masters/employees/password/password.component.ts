import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-password',
  templateUrl: './password.component.html',
  styleUrls: ['./password.component.css']
})
export class PasswordComponent implements OnInit {

  passwordForm: FormGroup;
  constructor(private fb: FormBuilder, private http: HttpService, private message: NzMessageService) {
  }

  //properties
  @Input() isVisible;
  @Input() employeeDetail;
  @Output() modalVisible = new EventEmitter<boolean>();
  @Output() passwordChanged = new EventEmitter<any>();
  isOkLoading = false;
  passwordVisible: boolean = false;
  confirmPasswordVisible: boolean = false;

  ngOnInit(): void {
   
    this.passwordForm = this.fb.group({
      password: ['', [Validators.required]],
      confirm: ['', [this.confirmValidator]],
    });
    this.passwordForm.reset();
    this.isOkLoading = false;
  }

  handleOk(employeeId): void {
    this.isOkLoading = true;
    let formData = new FormData();
    formData.append('employee_user_id', employeeId);
    formData.append('new_password', this.passwordForm.get('password').value);
    formData.append('confirm_password', this.passwordForm.get('confirm').value);

    this.http.changeEmployeePassword(formData).subscribe(res=>{
      if (res?.success) {
        this.isOkLoading = false;
        this.message.success(res?.message);
        this.passwordForm.reset();
        this.modalVisible.emit(false);
        this.passwordChanged.emit();
      } else {
        this.message.error(res?.message);
        this.passwordForm.reset();
        this.isOkLoading = false;
      }
    }, err=> this.isOkLoading = false)
  }

  // Validators
  validateConfirmPassword(): void {
    setTimeout(() => this.passwordForm.controls.confirm.updateValueAndValidity());
  }

  confirmValidator = (control: FormControl): { [s: string]: boolean } => {
    if (!control.value) {
      return { error: true, required: true };
    } else if (control.value !== this.passwordForm.controls.password.value) {
      return { confirm: true, error: true };
    }
    return {};
  };


  handleCancel(){
    this.modalVisible.emit(false);
    this.passwordForm.reset();
    this.isOkLoading = false;
  }
}
