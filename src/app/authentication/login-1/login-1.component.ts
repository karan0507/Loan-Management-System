import { Component, ElementRef, ViewChild } from '@angular/core'
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { ReCaptcha2Component } from 'ngx-captcha';
import { HttpService } from 'src/app/shared/services/http.service';


@Component({
      templateUrl: './login-1.component.html'
})

export class Login1Component {
      _currentSection = 'non_otp';
      token: string | undefined;
      loginForm: FormGroup;
      forgetForm: FormGroup;
      api_calling_loader: boolean;
      api_calling = {
            'getOTP': false,
            'confirmOtp': false,
            'confirmPassword': false,
      }
      carousel_data = [
            "assets/images/others/Frame.svg",
            "assets/images/others/Frame-1.svg",
            "assets/images/others/Frame-2.svg",
            "assets/images/others/Frame-3.svg",
      ]
      is_forget: boolean = false;
      is_link_send: boolean;
      otp = '';
      otpBoxValue = ''
      new_password = '';
      retype_password = '';
      isView: boolean = false;
      UserPermissionDataSubscription: any
      mappingData = []
      constructor(
            private fb: FormBuilder,
            private http: HttpService,
            private message: NzMessageService,
            private router: Router,
            private acRoute: ActivatedRoute,
            //   private permissionsService: NgxPermissionsService
      ) {
            this.token = undefined;
      }
      @ViewChild('captchaElem') captchaElem: ReCaptcha2Component;
      @ViewChild('langInput') langInput: ElementRef;

      public captchaIsLoaded = false;
      public captchaSuccess = false;
      public captchaIsExpired = false;
      public captchaResponse?: string;

      public theme: 'light' | 'dark' = 'light';
      public size: 'compact' | 'normal' = 'normal';
      public lang = 'en';
      public type: 'image' | 'audio';
      ngOnInit(): void {
            // this.acRoute.queryParams.subscribe((params: any) => {
            //       if (params['isForgot'] == 'true') {
            //             this.is_forget = true;
            //       }
            // });
            this.loginForm = this.fb.group({
                  email: [null, [Validators.required]],
                  password: [null, [Validators.required]],
                  // recaptcha:[null,[Validators.required]]
            });
            this.forgetForm = this.fb.group({
                  email: ['', [Validators.required, Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-z]{2,4}$")],],
            });
      }

      isOTPActive: boolean = false;
      getOTP() {
            let data = new FormData();
            data.append('email', this.loginForm.value.email);
            data.append('password', this.loginForm.value.password);
            this.api_calling_loader = true
            this.http.getUserOTP(data).subscribe((res: any) => {
                  if (res.success) {
                        this.isOTPActive = true;
                        this._currentSection = 'view_otp'
                  }
                  else {
                        this.message.error(res.message);
                  }
                  this.api_calling_loader = false
            }, (err) => {
                  this.api_calling_loader = false
            })
      }


      _apiCallLoader = { 'verifyOTP': false }
      submitForm(form): void {
            if (this.is_forget) {
                  if (this.forgetForm.invalid) {
                        return;
                  }
                  else {
                        let data = { 'email': form.value.email };
                        this.api_calling['getOTP'] = true
                        this.http.forgotPasswordSendOTP(data).subscribe((res) => {
                              this.api_calling['getOTP'] = false
                              if (res.success) {
                                    this.is_link_send = true;
                                    this.message.success(res.message);
                              }
                              else {
                                    this.message.error(res.message);
                              }
                        },
                              error => {
                                    this.api_calling['getOTP'] = false
                                    // this.message.error(error?.error?.detail)
                              })
                  }

            } else {
                  if (this.loginForm.invalid) {
                        return;
                  }
                  else {
                        if (!this.isOTPActive) {
                              this.getOTP();
                              return;
                        } else {
                              this.VerifyOtp();
                              return;
                              //       let data = new FormData();
                              // data.append('username', form.value.email)
                              // data.append('password', form.value.password)
                              // this.api_calling_loader = true
                              // this.http.UserLogin(data).subscribe((res) => {
                              //       this.api_calling_loader = false
                              //       if (res.success) {
                              //             localStorage.setItem('kvix_user_data', JSON.stringify(res.data));
                              //             if (localStorage.getItem('kvix_user_data')) {
                              //                   let check_token_exists = []
                              //                   let temp = JSON.parse(localStorage.getItem('kvix_user_data')).role_permission?.role_controler_mapping;
                              //                   for (let i = 0; i < temp.length; i++) {
                              //                         for (let j = 0; j < temp[i]?.controller_function?.length; j++) {
                              //                               check_token_exists.push(temp[i].controller_function[j])
                              //                         }
                              //                   }
                              //                   for (let i = 0; i < check_token_exists.length; i++) {
                              //                         if (check_token_exists[i]?.flag) { this.mappingData.push(check_token_exists[i]?.slug_name); }
                              //                   }

                              //                   // var check_token_exists = JSON.parse(localStorage.getItem('kvix_user_data')).permissions;
                              //                   // check_token_exists.push('')
                              //             }

                              //             this.http.setPermissionValue(this.mappingData);
                              //             // this.UserPermissionDataSubscription = this.http.globalUserPermissionsData.subscribe((value) => {
                              //             //       value.push(this.mappingData)
                              //             // });
                              //             this.message.success('Welcome to KVIX');
                              //             this.router.navigate(['/dashboard/home']);

                              //       }
                              //       else {
                              //             this.message.error(res.message);
                              //       }

                              // }, (err) => {
                              //       this.api_calling_loader = false
                              // })
                        }
                  }
            }
      }


      VerifyOtp() {
            if (this.otpBoxValue.length < 4) {
                  this.message.error('Please enter 4 digit OTP')
                  return;
            }
            if (!this.otpBoxValue) {
                  this.message.error('Please enter OTP')
                  return false
            }

            let data = {
                  'email': this.loginForm.value.email,
                  'otp': this.otpBoxValue,
                  'password': this.loginForm.value.password
            }
            this._apiCallLoader['confirmOtp'] = true
            this.http.verifyUserOtpPassword(data).subscribe((res: any) => {
                  this.api_calling['confirmOtp'] = false
                  if (res.success) {
                        // this.message.success(res.message);
                        localStorage.setItem('kvix_user_data', JSON.stringify(res.data));
                        if (localStorage.getItem('kvix_user_data')) {
                              let check_token_exists = []
                              let temp = JSON.parse(localStorage.getItem('kvix_user_data')).role_permission?.role_controler_mapping;
                              for (let i = 0; i < temp.length; i++) {
                                    for (let j = 0; j < temp[i]?.controller_function?.length; j++) {
                                          check_token_exists.push(temp[i].controller_function[j])
                                    }
                              }
                              for (let i = 0; i < check_token_exists.length; i++) {
                                    if (check_token_exists[i]?.flag) { this.mappingData.push(check_token_exists[i]?.slug_name); }
                              }

                              // var check_token_exists = JSON.parse(localStorage.getItem('kvix_user_data')).permissions;
                              // check_token_exists.push('')
                        }

                        this.http.setPermissionValue(this.mappingData);
                        // this.UserPermissionDataSubscription = this.http.globalUserPermissionsData.subscribe((value) => {
                        //       value.push(this.mappingData)
                        // });
                        this.message.success('Welcome to KVIX');
                        this.router.navigate(['/dashboard/home']);

                        this.is_forget = false
                        this.is_link_send = false
                        this._apiCallLoader['confirmOtp'] = false;
                  }
                  else {
                        this.message.error(res.message);
                        this._apiCallLoader['confirmOtp'] = false;
                  }
            }, (err) => {
                  this.api_calling['confirmOtp'] = false
            })
      }

      hidePassword() {
            if (this.isView) {
                  this.isView = false;
            } else {
                  this.isView = true
            }
      }

      onInputChange(event) {
            this.otpBoxValue = event
      }
      openPrivacyPolicy() {
            window.open("/privacy-policy");
      }
}    