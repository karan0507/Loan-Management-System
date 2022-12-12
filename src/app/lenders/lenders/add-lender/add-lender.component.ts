import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { differenceInCalendarDays } from 'date-fns';
import * as moment from 'moment';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzUploadChangeParam, NzUploadFile } from 'ng-zorro-antd/upload';
import { ComponentCanDeactivate } from 'src/app/shared/interfaces/component-can-deactivate';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-add-lender',
  templateUrl: './add-lender.component.html',
  styleUrls: ['./add-lender.component.css']
})
export class AddLenderComponent implements OnInit, ComponentCanDeactivate {

  addLenderForm: FormGroup;
  disabledDate = (current: Date): boolean =>
    // Can not select days before today and today
    differenceInCalendarDays(current, new Date()) > 0;
  isDirty = false;
  debounce: any;
  constructor(private fb: FormBuilder, private http: HttpService, private message: NzMessageService, private route: Router,
    private acRoute: ActivatedRoute, public global: GlobalServicesService
  ) {
  }
  canDeactivate(): boolean {
    return !this.isDirty
  };
  isEditMode: boolean;
  ngOnInit(): void {
    // checking lender type
    this.route.url.includes('child-lenders/') ? this.lenderType = 'Child' : this.lenderType = 'Parent';

    this.addLenderForm = this.fb.group({
      nbfcName: ['', [Validators.required, Validators.pattern('^[a-zA-Z \-\']+')]],
      addressLine1: ['', [Validators.required]],
      addressLine2: [''],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      pinCode: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6), Validators.pattern('^[0-9][0-9]{5}$')]],
      displayName: ['', [Validators.required]],
      contactNum: ['', [Validators.required, Validators.pattern('^[6-9][0-9]{9}$')]],
      lenderType: ['', [Validators.required]],
      lender: ['', [Validators.required]],
      personal: this.fb.group({
        name: ['', [Validators.required]],
        phoneNum: ['', [Validators.required, Validators.pattern('^[6-9][0-9]{9}$')]],
        email: ['', [Validators.required, Validators.email, Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-z]{2,4}$")]],
      }),
      bank: this.fb.group({
        bankName: [''],
        acNum: ['', [Validators.pattern("^[0-9]*$")]],
        acHolderName: [''],
        ifscCode: [''],
        branch: [''],
        upiID: [''],
      }),
      kyc: this.fb.group({
        cinNumber: ['', [Validators.required, Validators.pattern("^([L|U]{1})([0-9]{5})([A-Za-z]{2})([0-9]{4})([A-Za-z]{3})([0-9]{6})$")]],
        panNum: ['', [Validators.required, Validators.pattern("^([A-Z]){5}([0-9]){4}([A-Z]){1}$")]],
        gstNumber: ['', [Validators.required, Validators.pattern("^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$")]],
        dateOfIncorporation: ['', [Validators.required]]
      })
    });



    this.acRoute.queryParams.subscribe((res: any) => {
      if (res?.id) {
        this.editId = res.id;
        this.isEditMode = true;
      } else this.isEditMode = false;
    });

    if (this.isEditMode) {
      this.getStates();
      this.getLenders();
      this.setValuesForEdit();
    }
  }


  isOkLoading: boolean = false;
  isKycDocumentsAdded: boolean = false;
  handleOk(): void {
    this.isOkLoading = true;
    this.isDirty = false;
    let formData = new FormData();
    formData.append('name', this.addLenderForm.get('nbfcName').value);
    formData.append('display_name', this.addLenderForm.get('displayName').value);
    formData.append('phone_number', this.addLenderForm.get('contactNum').value);
    formData.append('lender_personal_name', this.addLenderForm.get('personal').get('name').value);
    formData.append('lender_personal_phone_no', this.addLenderForm.get('personal').get('phoneNum').value);
    formData.append('lender_personal_email', this.addLenderForm.get('personal').get('email').value);
    formData.append('account_holder_name', this.addLenderForm.get('bank').get('acHolderName').value);
    formData.append('bank_name', this.addLenderForm.get('bank').get('bankName').value);
    formData.append('account_number', this.addLenderForm.get('bank').get('acNum').value);
    formData.append('ifsc_code', this.addLenderForm.get('bank').get('ifscCode').value);
    formData.append('branch', this.addLenderForm.get('bank').get('branch').value);
    formData.append('primary_upi', this.addLenderForm.get('bank').get('upiID').value);
    formData.append('cin_number', this.addLenderForm.get('kyc').get('cinNumber').value);
    formData.append('pan_number', this.addLenderForm.get('kyc').get('panNum').value);
    formData.append('gst_number', this.addLenderForm.get('kyc').get('gstNumber').value);
    formData.append('date_of_incorporation', moment(this.addLenderForm.get('kyc').get('dateOfIncorporation').value).format("YYYY-MM-DD"));
    formData.append('address_1', this.addLenderForm.get('addressLine1').value);
    formData.append('address_2', this.addLenderForm.get('addressLine2').value);
    formData.append('city', this.addLenderForm.get('city').value);
    formData.append('state', this.addLenderForm.get('state').value);
    formData.append('pincode', this.addLenderForm.get('pinCode').value);
    formData.append('lender_type', this.addLenderForm.get('lenderType').value);
    this.lenderType == 'Child' ? formData.append('lender_parent', this.addLenderForm.get('lender').value) : '';
    this.isEditMode ? formData.append('lender_id', this.editId) : '';

    let routerLink: string = this.lenderType == 'Child' ? '/child-lenders' : '/parent-lenders';
    if (this.isEditMode) {
      this.http.editLender(formData).subscribe(res => {
        if (res?.success) {
          this.isOkLoading = false;
          this.message.success(res?.message);
          this.route.navigate([`/lenders${routerLink}`]);
        } else {
          this.message.error(res?.message);
          this.isOkLoading = false;
        }
      }, err => this.isOkLoading = false);
    }
    else {
      this.http.addNewLender(formData).subscribe(res => {
        if (res?.success) {
          this.isOkLoading = false;
          this.message.success(res?.message);
          this.route.navigate([`/lenders${routerLink}`]);
        } else {
          this.message.error(res?.message);
          this.isOkLoading = false;
        }
      }, err => this.isOkLoading = false);
    }
  }

  editId: any;
  kycDocuments: any[];
  setValuesForEdit() {
    if (!this.isEditMode) {
      return;
    }

    this.http.viewLenderDetails(this.editId).subscribe(res => {
      if (res?.success) {
        const data = res?.data;
        this.addLenderForm.get('nbfcName').setValue(data?.name);
        this.addLenderForm.get('addressLine1').setValue(data?.kyc_detail?.address_1);
        this.addLenderForm.get('addressLine2').setValue(data?.kyc_detail?.address_2);
        this.addLenderForm.get('city').setValue(data?.kyc_detail.city);
        this.addLenderForm.get('state').setValue(data?.kyc_detail.state.state_id);
        this.addLenderForm.get('pinCode').setValue(data?.kyc_detail.pincode);
        this.addLenderForm.get('contactNum').setValue(data?.phone_number);
        this.addLenderForm.get('displayName').setValue(data?.display_name);
        this.addLenderForm.get('lender').setValue(data?.lender_parent_id.lender_parent_id);
        this.addLenderForm.get('personal').get('name').setValue(data?.personal_detail.personal_name);
        this.addLenderForm.get('personal').get('phoneNum').setValue(data?.personal_detail.personal_phone_no);
        this.addLenderForm.get('personal').get('email').setValue(data?.personal_detail.personal_email);
        this.addLenderForm.get('bank').get('bankName').setValue(data?.bank.bank_name);
        this.addLenderForm.get('bank').get('acNum').setValue(data?.bank.account_number);
        this.addLenderForm.get('bank').get('acHolderName').setValue(data?.bank.account_holder_name);
        this.addLenderForm.get('bank').get('ifscCode').setValue(data?.bank.ifsc_code);
        this.addLenderForm.get('bank').get('branch').setValue(data?.bank.branch);
        this.addLenderForm.get('bank').get('upiID').setValue(data?.bank.primary_upi);
        this.addLenderForm.get('kyc').get('cinNumber').setValue(data?.kyc_detail.cin_number);
        this.addLenderForm.get('kyc').get('panNum').setValue(data?.kyc_detail?.pan_no);
        this.addLenderForm.get('kyc').get('gstNumber').setValue(data?.kyc_detail.gst_number);
        this.addLenderForm.get('kyc').get('dateOfIncorporation').setValue(data?.kyc_detail?.date_of_incorporation)
  
        this.kycDocuments = data.kyc_document;
      } else {
        this.message.error(res?.message);
      }
    });
  }

  //get parent lender
  parentLenderList: any[];
  lenderType: string;
  onSelectLenders() {
    if (this.lenderType == 'Parent') {
      this.addLenderForm.get('lender').clearValidators();
      this.addLenderForm.get('lender').updateValueAndValidity();
      this.parentLenderList = null;
      return;
    }
    this.addLenderForm.get('lender').setValidators([Validators.required]);
    this.addLenderForm.get('lender').updateValueAndValidity();
    this.getLenders();
  }

  getLenders() {
    this.http.getParentLendersList().subscribe(res => {
      if (res?.success) {
        this.parentLenderList = res?.data?.results;
      } else {
        this.message.error(res?.message);
      }
    })
  }
  isLoading: boolean = false;
  statesList: any[];
  getStates() {
    this.isLoading = true;
    this.http.getStates().subscribe(res => {
      if (res?.success) {
        this.isLoading = false;
        this.statesList = res?.data;
      } else {
        this.isLoading = false;
        this.message.error(res?.message);
      }
    })
  }

  onReset(e: MouseEvent) {
    e.preventDefault();
    this.addLenderForm.reset();
    for (const key in this.addLenderForm.controls) {
      if (this.addLenderForm.controls.hasOwnProperty(key)) {
        this.addLenderForm.controls[key].markAsPristine();
        this.addLenderForm.controls[key].updateValueAndValidity();
      }
    }
  }

  isDocumentModalOpen: boolean = false;
  documentAction: string;
  currentDocument: any;
  onDocumentAction(action, documentData) {
    this.isDocumentModalOpen = true;
    this.documentAction = action;
    this.currentDocument = documentData;
  }

  getBankBranch(data) {
    if (data.target.value.length < 11 || data.target.value.length > 11) {
      return
    }
    let param = {}
    param['ifsc_code'] = data.target.value
    clearTimeout(this.debounce);

    this.debounce = setTimeout(() => {
      this.http.getBranchFromIFSC(param).subscribe((res: any) => {
        this.addLenderForm.get('bank').get('branch').patchValue(res?.data?.BRANCH)
      });
    }, 800);

  }
}