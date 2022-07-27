import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzUploadChangeParam, NzUploadFile } from 'ng-zorro-antd/upload';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-add-lender',
  templateUrl: './add-lender.component.html',
  styleUrls: ['./add-lender.component.css']
})
export class AddLenderComponent implements OnInit {

  addLenderForm: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpService, private message: NzMessageService, private route: Router,
    private acRoute: ActivatedRoute,
    ) { 
  }

  isEditMode: boolean;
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
        acHolderName: ['', [Validators.required]],
        ifscCode: ['', [Validators.required]],
        branch: ['', [Validators.required]],
        upiID: ['', [Validators.required]],
      }),
      kyc: this.fb.group({
        aadharNum: ['', [Validators.required]],
        panNum: ['', [Validators.required]],
      }),
      other: this.fb.group({
        totalCommit: ['', [Validators.required]],
        fldg: ['', [Validators.required]],
        roiUtilized: ['', [Validators.required]],
        roiUnUtilized: ['', [Validators.required]],
      }),
    });

    this.getStates();

    this.route.url.includes('/edit-branch') ? this.isEditMode = true : this.isEditMode = false;
    this.setValuesForEdit();
  }


  isOkLoading: boolean = false;
  isKycDocumentsAdded:boolean= false;
  handleOk(): void {
    // console.log(this.fileList)
    this.isOkLoading = true;
    let formData = new FormData();
    formData.append('nbfc_name', this.addLenderForm.get('nbfcName').value);
    formData.append('address_1', this.addLenderForm.get('addressLine1').value);
    formData.append('address_2', this.addLenderForm.get('addressLine2').value);
    formData.append('address_3', '');
    formData.append('landmark', '');
    formData.append('city', this.addLenderForm.get('city').value);
    formData.append('state', this.addLenderForm.get('state').value);
    formData.append('pincode', this.addLenderForm.get('pinCode').value);
    formData.append('display_name', this.addLenderForm.get('displayName').value);
    formData.append('phone_number', this.addLenderForm.get('contactNum').value);
    formData.append('lender_personal_name', this.addLenderForm.get('personal').get('name').value);
    formData.append('lender_personal_phone_no', this.addLenderForm.get('personal').get('phoneNum').value);
    formData.append('lender_personal_email', this.addLenderForm.get('personal').get('email').value);
    formData.append('bank_name', this.addLenderForm.get('bank').get('bankName').value);
    formData.append('account_holder_name', this.addLenderForm.get('bank').get('acHolderName').value);
    formData.append('account_number', this.addLenderForm.get('bank').get('acNum').value);
    formData.append('ifsc_code', this.addLenderForm.get('bank').get('ifscCode').value);
    formData.append('branch', this.addLenderForm.get('bank').get('branch').value);
    formData.append('primary_upi', this.addLenderForm.get('bank').get('upiID').value);
    formData.append('adhar_number', this.addLenderForm.get('kyc').get('aadharNum').value);
    formData.append('pan_number', this.addLenderForm.get('kyc').get('panNum').value);
    formData.append('total_commitment', this.addLenderForm.get('other').get('totalCommit').value);
    formData.append('fldg', this.addLenderForm.get('other').get('fldg').value);
    formData.append('roi_utilized', this.addLenderForm.get('other').get('roiUtilized').value);
    formData.append('roi_unutilized', this.addLenderForm.get('other').get('roiUnUtilized').value);
    this.fileList.forEach((file: any) => {
      formData.append('documents', file);
    });

    this.isEditMode ? formData.append('id', this.editId) : '';

    // this.http.addNewBranch(formData).subscribe(res => {
    //   if (res?.success) {
    //     this.isOkLoading = false;
    //     this.message.success(res?.message);
    //     this.route.navigate(['/masters/branches'])
    //   } else {
    //     this.message.error(res?.message);
    //     this.isOkLoading = false;
    //   }
    // });
  }

  onCancel(e: MouseEvent): void {
   this.onReset(e);

    this.route.navigate(['/masters/branches'])
  }

  editId: any;
  setValuesForEdit() {
    if (!this.isEditMode) {
      return;
    }
    this.acRoute.queryParams.subscribe((res: any) => {
      if (res?.id) this.editId = res.id;
    });
    this.http.getSpecificBranch(this.editId).subscribe(res => {
      if (res?.success) {
        const data = res?.data;
        this.addLenderForm.get('branchName').setValue(data.branch_name);
        this.addLenderForm.get('addressLine1').setValue(data.address_line_1);
        this.addLenderForm.get('addressLine2').setValue(data.address_line_2);
        this.addLenderForm.get('city').setValue(data.city);
        this.addLenderForm.get('state').setValue(data.state.id);
        this.addLenderForm.get('pinCode').setValue(data.pincode);
        this.addLenderForm.get('contactNum').setValue(data.branch_contact_number);
        this.addLenderForm.get('status').setValue(data.status);
        this.addLenderForm.get('branchCode').setValue(data.branch_code);
      } else {
        this.message.error(res?.message);
      }
    });
  }

  statesList: any[];
  getStates() {
    this.http.getStates().subscribe(res => {
      if (res?.success) {
        this.statesList = res?.data;
      } else {
        this.message.error(res?.message);
      }
    })
  }

  onReset(e:MouseEvent){
    e.preventDefault();
    this.addLenderForm.reset();
    for (const key in this.addLenderForm.controls) {
      if (this.addLenderForm.controls.hasOwnProperty(key)) {
        this.addLenderForm.controls[key].markAsPristine();
        this.addLenderForm.controls[key].updateValueAndValidity();
      }
    }
  }


  fileList: NzUploadFile[] = [];
  beforeUpload = (file: NzUploadFile): boolean => {
    this.fileList = this.fileList.concat(file);
    return false;
  };

}