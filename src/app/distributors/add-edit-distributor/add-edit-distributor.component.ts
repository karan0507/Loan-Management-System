import { Component, OnInit, HostListener } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzUploadFile } from 'ng-zorro-antd/upload';
import { ComponentCanDeactivate } from 'src/app/shared/interfaces/component-can-deactivate';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-add-edit-distributor',
  templateUrl: './add-edit-distributor.component.html',
  styleUrls: ['./add-edit-distributor.component.css']
})
export class AddEditDistributorComponent implements OnInit, ComponentCanDeactivate {

  // canDeactivate(): boolean;



  // @HostListener('window:beforeunload', ['$event'])
  // unloadNotification($event: any) {
  //     if (!this.canDeactivate()) {
  //         $event.returnValue =true;
  //     }
  // }
  // Document Vars
  finalDocMaster: any = [];
  _currDocumentData: any
  isModalVisible: boolean = false;
  modalAction: any
  showModal: boolean = false
  // Internal docs:
  fileList: any = [];
  fileListSecond: any = [];
  fileListthird: any = []
  _currentFile3: any
  _currentFileName
  _currentFileName2
  isDirty
  distributorForm: FormGroup
  firmType: []
  loadBtn: boolean = false;
  states: []
  cardLoader: boolean = true;
  // Edit Distributors Vars
  currentDistributorID: any
  isEdit: boolean = false;
  currentDistributorDetials
  switchValue: boolean = false;
  branchList: any = [];
  isAddNewBankAcc: boolean = false;
  constructor(private fb: FormBuilder, private http: HttpService, private message: NzMessageService, private router: Router,
    private ac_route: ActivatedRoute) { }

    canDeactivate(): boolean{
      return !this.isDirty
    };
    
  ngOnInit(): void {

    this.ac_route.queryParams.subscribe((res: any) => {
      if (res['id']) {
        this.currentDistributorID = res['id']
        this.isEdit = true;
        if (this.isEdit) {
          this.getDistributorsDetaisl()
        }
      }

    })

    this.distributorForm = this.fb.group({
      firm_code: [null, { disabled: true }],
      firm_name: [null, [Validators.required]],
      firm_type: [null, [Validators.required]],
      address_line_1: [null, [Validators.required]],
      address_line_2: [null, [Validators.required]],
      city: [null, [Validators.required]],
      state: [null, [Validators.required]],
      tan_number: [null, [Validators.required]],
      pincode: [null, [Validators.required]],
      mobile: [null, [Validators.required, Validators.pattern('^[6-9][0-9]{9}$')]],
      email: ['', [Validators.required, Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-z]{2,4}$")],],
      lat:[null, [Validators.required]],
      long:[null, [Validators.required]],
      license: [null, [Validators.required]],
      // license_copy: [null, [Validators.required]],
      branchId: [null, [Validators.required]],
      acc_name: [null, [Validators.required]],
      bank_name: [null, [Validators.required]],
      ac_number: [null, [Validators.required]],
      ifsc_code: [null, [Validators.required]],
      branch: [null, [Validators.required]],

      acc_name2: [null],
      bank_name2: [null],
      ac_number2: [null],
      ifsc_code2: [null],
      branch2: [null],

      daily_credit_limit: [null],
      max_appr_limit: [null],
      no_disbursement: [null],
      overall_credit: [null],
      // switch: [false, [Validators.required]]
    })
  }

  submitDistributorDetails(value) {
    console.log(this.distributorForm.value.firm_name);
    this.loadBtn = true;
    this.isDirty= false;
    let data = new FormData();

    if (this.isEdit) {
      data.append('distributor_firm',this.currentDistributorID)
    }
    data.append('firm_name', this.distributorForm.get('firm_name').value);
    data.append('firm_type', this.distributorForm.get('firm_type').value);
    data.append('address_line_1', this.distributorForm.get('address_line_1').value);
    data.append('address_line_2', this.distributorForm.get('address_line_2').value);
    data.append('city', this.distributorForm.get('city').value);
    data.append('state', this.distributorForm.get('state').value);
    data.append('pincode', this.distributorForm.get('pincode').value);
    data.append('mobile', this.distributorForm.get('mobile').value);
    data.append('email', this.distributorForm.get('email').value);
    data.append('tan_number', this.distributorForm.get('tan_number').value);
    data.append('latitude', this.distributorForm.get('lat').value);
    data.append('longitude', this.distributorForm.get('long').value);
    data.append('firm_license_number', this.distributorForm.get('license').value);
    // data.append('license_copy', this._currentFileName);
    data.append('distributor_firm_branch', JSON.stringify([this.distributorForm.get('branchId').value]));
    data.append('lenders_assigned', JSON.stringify([15]));
    
    // let bankAccData = {};

    // data.append('add_bank_account', JSON.stringify(['8','23']));
    let addr_temp = [
      {
        "ifsc_code": this.distributorForm.get('ifsc_code').value,
        "bank_name": this.distributorForm.get('bank_name').value,
        "branch": this.distributorForm.get('branch').value,
        "account_holder_name": this.distributorForm.get('acc_name').value,
        "account_number": this.distributorForm.get('ac_number').value,
      }];
      // data.append("upload_cheque",this._currentFileName2)

    if (this.isAddNewBankAcc && this.distributorForm.get('acc_name2').value && this.distributorForm.get('ac_number2').value) {
      addr_temp.push({
        "ifsc_code": this.distributorForm.get('ifsc_code2').value,
        "bank_name": this.distributorForm.get('bank_name2').value,
        "branch": this.distributorForm.get('branch2').value,
        "account_holder_name": this.distributorForm.get('acc_name2').value,
        "account_number": this.distributorForm.get('ac_number2').value,
      })

      data.append("upload_cheque",this._currentFile3)
    } else if (this.isAddNewBankAcc && (!this.distributorForm.get('acc_name2').value) && (!this.distributorForm.get('ac_number2').value)) {
      this.message.error("Please check secondary bank details")
      return
    }
    data.append('add_bank_account', JSON.stringify(addr_temp))
    
    data.append('daily_credit_limit', this.distributorForm.get('daily_credit_limit').value);
    data.append('overall_credit_limit', this.distributorForm.get('overall_credit').value);
    data.append('number_of_disbursements_per_day', this.distributorForm.get('no_disbursement').value);
    data.append('maximum_loan_amount_per_customer', this.distributorForm.get('max_appr_limit').value);
    // data.append('is_active', this.distributorForm.get('switch').value ? 'Active' : 'Inactive')

    this.http.addEditDistributor(data).subscribe((res: any) => {
      if (res?.success) {
        this.message.success(res?.message)
        this.loadBtn = false;
        this.router.navigateByUrl('/distributors')
      } else {
        this.message.error(res?.message)
        this.loadBtn = false;

      }
    },error=>{
      this.loadBtn = false;
    })
  }


  getFirmType() {
    this.http.getFirmType().subscribe((res: any) => {
      this.firmType = res?.data
    })
  }

  getStates() {
    this.http.getStates().subscribe((res: any) => {
      if (res?.success) {
        this.states = res?.data
      } else {
        this.message.error(res?.message)
      }
    })
  }

  getDistributorsDetaisl() {
    this.cardLoader = true
    this.getFirmType();
    this.getStates();
    this.getBranches()
    this.http.getDistributorsDetails(this.currentDistributorID).subscribe((res: any) => {
      if (res?.success) {
        this.distributorForm.markAllAsTouched()
        this.currentDistributorDetials = res?.data
        this.finalDocMaster = this.currentDistributorDetials?.documents
        this.distributorForm.get('firm_code').patchValue(this.currentDistributorDetials.firm_code ? this.currentDistributorDetials.firm_code : '')
        this.distributorForm.get('firm_name').patchValue(this.currentDistributorDetials.firm_name ? this.currentDistributorDetials.firm_name : '')
        this.distributorForm.get('firm_type').patchValue(this.currentDistributorDetials?.firm_type ? this.currentDistributorDetials?.firm_type : '')
        this.distributorForm.get('address_line_1').patchValue(this.currentDistributorDetials?.full_address ? this.currentDistributorDetials?.full_address?.address_line_1 : null)
        this.distributorForm.get('address_line_2').patchValue(this.currentDistributorDetials?.full_address ? this.currentDistributorDetials?.full_address?.address_line_2 : null)
        this.distributorForm.get('city').patchValue(this.currentDistributorDetials?.full_address ? this.currentDistributorDetials?.full_address?.city : null)
        this.distributorForm.get('state').patchValue(this.currentDistributorDetials?.full_address ? this.currentDistributorDetials?.full_address?.state : null)

        this.distributorForm.get('license').patchValue(this.currentDistributorDetials?.firm_license_number ? this.currentDistributorDetials?.firm_license_number : null)
        this.distributorForm.get('lat').patchValue(this.currentDistributorDetials?.latitude ? this.currentDistributorDetials?.latitude : null)
        this.distributorForm.get('long').patchValue(this.currentDistributorDetials?.longitude ? this.currentDistributorDetials?.longitude : null)
        // this.distributorForm.get('license_copy').patchValue(this.currentDistributorDetials?.firm_license_copy ? this.currentDistributorDetials?.firm_license_copy : null)
        this.distributorForm.get('branchId').patchValue(this.currentDistributorDetials?.branch_assigned?.branch_name ? this.currentDistributorDetials?.branch_assigned?.branch_name : null)

        this.distributorForm.get('pincode').patchValue(this.currentDistributorDetials?.full_address ? this.currentDistributorDetials?.full_address?.pincode : null)
        this.distributorForm.get('mobile').patchValue(this.currentDistributorDetials?.firm_contact_details?.mobile ? this.currentDistributorDetials?.firm_contact_details?.mobile : null)
        this.distributorForm.get('email').patchValue(this.currentDistributorDetials?.firm_contact_details?.email ? this.currentDistributorDetials?.firm_contact_details?.email : null)
        this.distributorForm.get('tan_number').patchValue(this.currentDistributorDetials?.tan_number ? this.currentDistributorDetials?.tan_number : null)
        // this.distributorForm.get('acc_name').patchValue(this.currentDistributorDetials?.bank_details?.bank ? this.currentDistributorDetials?.bank_details?.bank?.account_holder_name : null)
        // this.distributorForm.get('bank_name').patchValue(this.currentDistributorDetials?.bank_details?.bank ? this.currentDistributorDetials?.bank_details?.bank?.bank_name : null)
        // this.distributorForm.get('ac_number').patchValue(this.currentDistributorDetials?.bank_details?.bank ? this.currentDistributorDetials?.bank_details?.bank?.account_number : null)
        // this.distributorForm.get('ifsc_code').patchValue(this.currentDistributorDetials?.bank_details?.bank ? this.currentDistributorDetials?.bank_details?.bank?.ifsc_code : null)
        // this.distributorForm.get('branch').patchValue(this.currentDistributorDetials?.bank_details?.bank ? this.currentDistributorDetials?.bank_details?.bank?.branch : null)


        // Other Details 
        this.distributorForm.get('daily_credit_limit').patchValue(this.currentDistributorDetials?.credit_limits?.credit_limits ? this.currentDistributorDetials?.credit_limits?.credit_limits?.daily_credit_limit : null)
        this.distributorForm.get('max_appr_limit').patchValue(this.currentDistributorDetials?.credit_limits?.credit_limits ? this.currentDistributorDetials?.credit_limits?.credit_limits?.maximum_loan_amount_per_customer : null)
        this.distributorForm.get('no_disbursement').patchValue(this.currentDistributorDetials?.credit_limits?.credit_limits ? this.currentDistributorDetials?.credit_limits?.credit_limits?.number_of_disbursements_per_day : null)
        this.distributorForm.get('overall_credit').patchValue(this.currentDistributorDetials?.credit_limits?.credit_limits ? this.currentDistributorDetials?.credit_limits?.credit_limits?.overall_credit_limit : null)

        this.cardLoader = false
      } else {
        this.cardLoader = false
        this.message.error(res?.message)
      }
    })
  }

  getBranches() {
    this.http.getBranchList().subscribe((res: any) => {
      if (res?.success) {
        this.branchList = res?.data?.results;
      } else {
        this.message.error(res?.message);
      }
    })
  }

  beforeUploadName = (file: NzUploadFile): boolean => {

    if (!((file?.type == 'pdf') || (file?.type == 'application/pdf') || (file?.type == 'img') || (file?.type == 'jpeg') || (file?.type == 'image/jpeg') || (file?.type == 'jpg') || (file?.type == 'image/png'))) {
      this.fileList = [];
      this._currentFileName = null;
      this.message.error('Please check the file type')
      return false
    }
    this.fileList = [];
    this.fileList = this.fileList.concat(file);
    this._currentFileName = file;
    return false;
  };

  beforeUpload = (file: NzUploadFile): boolean => {
    if (!((file?.type == 'pdf') || (file?.type == 'application/pdf') || (file?.type == 'img') || (file?.type == 'jpeg') || (file?.type == 'png') || (file?.type == 'image/jpeg') || (file?.type == 'image/png'))) {
      this.fileListSecond = [];
      this._currentFileName2 = null;
      this.message.error('Please check the file type')
      return false
    }
    this.fileListSecond = [];
    this.fileListSecond = this.fileListSecond.concat(file);
    this._currentFileName2 = file;
    // this.generateBase64View(file)
    return false;
  };

  beforeUpload2 = (file: NzUploadFile): boolean => {
    if (!((file?.type == 'pdf') || (file?.type == 'application/pdf') || (file?.type == 'img') || (file?.type == 'jpeg') || (file?.type == 'png') || (file?.type == 'image/jpeg') || (file?.type == 'image/png'))) {
      this.fileListthird = [];
      this._currentFile3 = null;
      this.message.error('Please check the file type')
      return false
    }
    this.fileListthird = [];
    this.fileListthird = this.fileListthird.concat(file);
    this._currentFile3 = file;
    // this.generateBase64View(file)
    return false;
  };
}
