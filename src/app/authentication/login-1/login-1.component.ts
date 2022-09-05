import { Component } from '@angular/core'
import { FormBuilder, FormGroup,  Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';


@Component({
    templateUrl: './login-1.component.html'
})

export class Login1Component {
    loginForm: FormGroup;
    forgetForm: FormGroup;
    api_calling_loader: boolean;
    carousel_data = [
          "assets/images/others/Frame.svg",
          "assets/images/others/Frame-1.svg",
          "assets/images/others/Frame-2.svg",
          "assets/images/others/Frame-3.svg",
    ]
    is_forget: boolean = false;
    is_link_send: boolean;
    otp = '';
    new_password = '';
    retype_password = '';
    isView: boolean = false;
    UserPermissionDataSubscription : any

    constructor(
          private fb: FormBuilder,
          private http: HttpService,
          private message: NzMessageService,
          private router: Router,
        //   private permissionsService: NgxPermissionsService
          ) {
    }

    ngOnInit(): void {
          this.loginForm = this.fb.group({
                email: [null, [Validators.required]],
                password: [null, [Validators.required]]
          });
          this.forgetForm = this.fb.group({
                email: ['', [Validators.required]],
          });
    }


    submitForm(form): void {
          if (this.is_forget) {
                if (this.forgetForm.invalid) {
                      return;
                } 
                // else {
                //       let data = { 'email': form.value.email }
                //       this.api_calling_loader = true,
                //             this.http.sendOtp(data).subscribe((res) => {
                //                   this.api_calling_loader = false
                //                   if (res.success) {
                //                         this.is_link_send = true;
                //                         this.message.success(res.message);
                //                   }
                //                   else {
                //                         this.message.error(res.message);
                //                   }
                //             }, (err) => {else {
                //       let data = { 'email': form.value.email }
                //       this.api_calling_loader = true,
                //             this.http.sendOtp(data).subscribe((res) => {
                //                   this.api_calling_loader = false
                //                   if (res.success) {
                //                         this.is_link_send = true;
                //                         this.message.success(res.message);
                //                   }
                //                   else {
                //                         this.message.error(res.message);
                //                   }
                //             }, (err) => {
                //                   this.api_calling_loader = false
                //                   console.log(err)
                //             })
                
          } else {
                if (this.loginForm.invalid) {
                      return;
                }
                else {
                      let data = new FormData();
                      data.append('email', form.value.email)
                      data.append('password', form.value.password)
                      this.api_calling_loader = true
                  this.http.UserLogin(data).subscribe((res) => {
                            this.api_calling_loader = false
                            if (res.success) {
                                  localStorage.setItem('kvix_user_data', JSON.stringify(res.data));
                              //     if(localStorage.getItem('kvix_user_data')){
                              //           var check_token_exists = JSON.parse(localStorage.getItem('kvix_user_data')).permissions;
                              //           check_token_exists.push('')
                              //         }
                                    //   this.UserPermissionDataSubscription = this.http.globalUserPermissionsData.subscribe((value) => {
                                    //     value.push('')
                                    //   });
                                  this.message.success('Welcome to Kvix');
                                  this.router.navigate(['/dashboard/home']);

                            }
                            else {
                                  this.message.error(res.message);
                            }

                      }, (err) => {
                            this.api_calling_loader = false
                            console.log(err)
                      })
                }
          }
    }
    VerifyOtp() {
          console.log(this.otp)
          if (!this.otp) {
                this.message.error('Please enter OTP')
                return false
          }
          if (!this.new_password) {
                this.message.error('Pleasen enter new password')
                return false
          }
          if (!this.retype_password) {
                this.message.error('Please retype new password')
                return false
          }
          if (this.new_password !== this.retype_password) {
                this.message.error('new password and retype password should be match')
                return false
          }
          let data = {
                'email': this.forgetForm.value.email,
                'otp': this.otp,
                'new_password': this.new_password,
                'retype_password': this.retype_password
          }
          this.api_calling_loader = true
        //   this.http.VerifyOtptopasswordchange(data).subscribe((res) => {
        //         this.api_calling_loader = false
        //         if (res.success) {
        //               this.message.success(res.message);
        //               this.is_forget = false
        //               this.is_link_send = false
        //         }
        //         else {
        //               this.message.error(res.message);
        //         }
        //   }, (err) => {
        //         this.api_calling_loader = false
        //         console.log(err)
        //   })
    }

    hidePassword() {
          if (this.isView) {
                this.isView = false;
          } else {
                this.isView = true
          }
    }
}    