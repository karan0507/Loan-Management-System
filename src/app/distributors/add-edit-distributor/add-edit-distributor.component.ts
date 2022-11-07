import { Component, OnInit, HostListener } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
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
  debounce: any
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
  lat: any
  lng: any
  constructor(private fb: FormBuilder, private http: HttpService, private message: NzMessageService, private router: Router,
    private ac_route: ActivatedRoute) { }

  canDeactivate(): boolean {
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
      pincode: [null, [Validators.required, Validators.minLength(6), Validators.maxLength(6), Validators.pattern('^[0-9][0-9]{5}$')]],
      mobile: [null, [Validators.required, Validators.pattern('^[6-9][0-9]{9}$')]],
      email: ['', [Validators.required, Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-z]{2,4}$")],],
      lat: [null, [Validators.required]],
      long: [null, [Validators.required]],
      license: [null, [Validators.required]],
      // license_copy: [null, [Validators.required]],
      branchId: [null, [Validators.required]],
      lenders_assigned: [null, [Validators.required]],
      bankacc_array: this.fb.array([]),
      daily_credit_limit: [null, [Validators.required]],
      max_appr_limit: [null, [Validators.required]],
      no_disbursement: [null, [Validators.required]],
      overall_credit: [null, [Validators.required]],
      // switch: [false, [Validators.required]]
    })
  }


  addNewBankDetails(data?) {
    this.bankacc_array.push(this.addBankControls(data))
  }
  removeAddressAt(i) {
    this.bankacc_array.removeAt(i);
  }

  get bankacc_array(): FormArray {
    return <FormArray>this.distributorForm.get('bankacc_array');
  }

  getBankList(form) {
    return form.controls.bankacc_array.controls;
  }

  private addBankControls(data?): FormGroup {
    if (data) {
      if (this.isEdit) {
        return this.fb.group({
          account_holder_name: [data?.account_holder_name, [Validators.required]],
          bank_name: [data?.bank_name, [Validators.required]],
          account_number: [data?.account_number, [Validators.required]],
          ifsc_code: [data?.ifsc_code, [Validators.required]],
          branch: [data?.branch, [Validators.required]],
          id: [data.id]
        });
      } else {
        return this.fb.group({
          account_holder_name: [data?.account_holder_name, [Validators.required]],
          bank_name: [data?.bank_name, [Validators.required]],
          account_number: [data?.account_number, [Validators.required]],
          ifsc_code: [data?.ifsc_code, [Validators.required]],
          branch: [data?.branch, [Validators.required]],
          id: [data.id]
        });
      }
    } else {
      return this.fb.group({
        account_holder_name: [null, [Validators.required]],
        bank_name: [null, [Validators.required]],
        account_number: [null, [Validators.required]],
        ifsc_code: [null, [Validators.required]],
        branch: [null, [Validators.required]],
      });
    }
  }



  submitDistributorDetails(value) {
    this.loadBtn = true;
    this.isDirty = false;
    let data = new FormData();

    if (this.isEdit) {
      data.append('distributor_firm', this.currentDistributorID)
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
    data.append('lenders_assigned', JSON.stringify(this.distributorForm.get('lenders_assigned').value));

    data.append('add_bank_account', JSON.stringify(this.distributorForm.get('bankacc_array').value))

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
    }, error => {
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

        if (this.currentDistributorDetials?.bank_details) {
          this.currentDistributorDetials?.bank_details.forEach(element => {
            this.addNewBankDetails(element)
          });
        } else {
          this.addNewBankDetails()
        }
        // Other Details 
        this.distributorForm.get('daily_credit_limit').patchValue(this.currentDistributorDetials?.credit_limits?.daily_credit_limit ? this.currentDistributorDetials?.credit_limits?.daily_credit_limit : null)
        this.distributorForm.get('max_appr_limit').patchValue(this.currentDistributorDetials?.credit_limits ? this.currentDistributorDetials?.credit_limits?.maximum_loan_amount_per_customer : null)
        this.distributorForm.get('no_disbursement').patchValue(this.currentDistributorDetials?.credit_limits ? this.currentDistributorDetials?.credit_limits?.number_of_disbursements_per_day : null)
        this.distributorForm.get('overall_credit').patchValue(this.currentDistributorDetials?.credit_limits ? this.currentDistributorDetials?.credit_limits?.overall_credit_limit : null)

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
  }

  lenderList: any[] = [];
  getLenderList() {
    this.http.getChildLendersList(null).subscribe(res => {
      if (res?.success) {
        this.lenderList = res?.data?.results;
      } else {
        this.message.error(res?.message);
      }
    })
  }

  getBankBranch(data) {

    // clearTimeout(this.debounce);
    // this.debounce = setTimeout(() => {
    //       this.http.getBranchFromIFSC(data).subscribe((res:any)=>{
    //       });
    // }, 500);

  }
}
