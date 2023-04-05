import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
import { Component, OnInit, SimpleChanges } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ComponentCanDeactivate } from 'src/app/shared/interfaces/component-can-deactivate';
import { differenceInCalendarDays } from 'date-fns';
import * as moment from 'moment';

@Component({
  selector: 'app-add-edit-customer',
  templateUrl: './add-edit-customer.component.html',
  styleUrls: ['./add-edit-customer.component.css']
})
export class AddEditCustomerComponent implements OnInit, ComponentCanDeactivate {
  //  Document Actions and Vars
  debounce: any
  isModalVisible: boolean = false;
  modalAction: any;
  altMobileCheck: boolean = false;
  // Aadhar boolean:
  isAadharAvailable: boolean = false;
  currAddrProof: any
  currIdProof: any
  isDirty = false;
  // aadharMaster: any = []

  //kyc documents:
  // identityDocArray: any = []
  // addressDocArray: any = []
  finalDocMaster = []

  customerForm: FormGroup
  distributorList: any = []
  addr_proof_list: any = []
  id_proof_list: any = [];
  occupationData = [
    {
      id: 'Employed',
      occupation: 'Employed'
    },
    {
      id: 'Self Employed',
      occupation: 'Self Employed'
    },
    {
      id: 'Unemployed',
      occupation: 'Unemployed'
    },
    {
      id: 'Retired',
      occupation: 'Retired'
    },
    {
      id: 'Student',
      occupation: 'Student'
    },
    {
      id: 'Farmer',
      occupation: 'Farmer'
    },
  ]
  //Other Details
  relationShipData = [
    {
      id: 'Son of (S/o)',
      relation: 'Son of (S/o)'
    },
    {
      id: 'Daughter of (D/o)',
      relation: 'Daughter of (D/o)'
    },
    {
      id: 'Wife of (W/o)',
      relation: 'Wife of (W/o)'
    },
  ]
  isEdit: boolean = false;
  _currCustomerId: any
  _currCustomerData: any
  _currDocumentData: any = null;
  _aadharMaster: any;
  // Loader
  cardLoader: boolean = false
  saveBtnLoader: boolean = false;
  constructor(private fb: FormBuilder, private http: HttpService, public global: GlobalServicesService, private message: NzMessageService,
    private acroute: ActivatedRoute, private route: Router) { }
  states: any;
  disabledDate = (current: Date): boolean =>
    // Can not select days before today and today
    differenceInCalendarDays(current, new Date()) > 0;
  customRanges = {
    Today: [new Date(), new Date()],
    'Last 7 days': [new Date().setDate(new Date().getDate() - 7), new Date()],
    'This Month': [new Date(new Date().getFullYear(), new Date().getMonth(), 1), new Date()],
    'Last Month': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 1), new Date(new Date().getFullYear(), new Date().getMonth(), -1, 30, 31)],
    'Last 3 Months': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 3), new Date(new Date().getFullYear(), new Date().getMonth(), -1, 30, 31)],
    'Last 6 Months': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 6), new Date(new Date().getFullYear(), new Date().getMonth(), -1, 30, 31)],
    'This Year': [new Date(new Date().getFullYear(), 0, 1), new Date()],
    'Last Year': [new Date(new Date().getFullYear() - 1, 0, 1), new Date(new Date().getFullYear() - 1, 11, 31)],
  };

  canDeactivate(): boolean {
    return !this.isDirty
  };

  ngOnInit(): void {
    this.customerForm = this.fb.group({
      full_name: ['', [Validators.required, Validators.pattern('^[a-zA-Z \-\']+')]],
      firm_code: [''],
      firm_name: ['', [Validators.required]],
      // adddr_1: ['', [Validators.required]],
      // addr_2: ['', [Validators.required]],
      // city: ['', [Validators.required]],
      // state: ['', [Validators.required]],
      // pincode: ['', [Validators.minLength(6), Validators.maxLength(6), Validators.required]],
      phone_no: ['', [Validators.required, Validators.pattern('^[6-9][0-9]{9}$')]],
      email: ['', [Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-z]{2,4}$")],],
      alt_phone_no: ['', [Validators.required, Validators.pattern('^[6-9][0-9]{9}$')]],
      dob: ['', [Validators.required]],
      occupation: ['', [Validators.required]],
      relation_type: ['', [Validators.required]],
      relation_name: ['', [Validators.required]],
      account_holder_name: ['', [Validators.required, Validators.pattern('^[a-zA-Z \-\']+')]],
      bank_name: ['', [Validators.required, Validators.pattern('^[a-zA-Z \-\']+')]],
      ac_number: ['', [Validators.required]],
      ifsc_code: ['', [Validators.required]],
      branch: ['', [Validators.required]],
      upi_id: [''],
      aadhar_no: ["", [Validators.minLength(12), Validators.maxLength(12)]],
      pan_no: ["", [Validators.minLength(10), Validators.pattern("[A-Z]{5}[0-9]{4}[A-Z]{1}")]],
      // isAadhar: ["true", [Validators.required]],[A-Z]{5}[0-9]{4}[A-Z]{1}
      // addr_proof: [''],
      // id_proof: [''],

      addrPrrof: this.fb.array([])
    },)

    this.acroute.queryParams.subscribe((res: any) => {
      if (res['id']) {
        this._currCustomerId = res['id'];
        this.isEdit = true
        this.getCustomerDetails()
      }
    })
  }


  addNewAddress(data?) {
    this.addrPrrof.push(this.addAddressControls(data))
  }

  get addrPrrof(): FormArray {
    return <FormArray>this.customerForm.get('addrPrrof');
  }

  get_addressList(form) {
    return form.controls.addrPrrof.controls;
  }

  removeAddressAt(i) {
    this.addrPrrof.removeAt(i);
  }


  private addAddressControls(data?): FormGroup {
    if (data) {
      if (this.isEdit) {
        return this.fb.group({
          address_1:[data?.address_1 ? data?.address_1 : ''],
          address_2:[data?.address_2 ? data?.address_2 : ''],
          house_number: [data?.house_number ? data?.house_number : ''],
          locality: [data?.locality ? data?.locality : ''],

          landmark: [data?.landmark ? data?.landmark : ''],
          street: [data?.street ? data?.street : ''],
          sub_district: [data?.sub_district ? data?.sub_district : ''],
          district: [data?.district ? data?.district : '', [Validators.required]],
          pincode: [data?.pincode ? data?.pincode : '', [Validators.required, Validators.minLength(6), Validators.maxLength(6), Validators.pattern('^[0-9][0-9]{5}$')]],
          state: [data?.state?.id ? data?.state?.id : '', [Validators.required, Validators.min(1)]],
          city: [data?.city ? data?.city : '', [Validators.required]],
          confirm_address: [data?.confirm_address, [Validators.required]],
          id: [data.id],
          address_type: [data?.address_type == 'Aadhar' ? 'KYC' : data?.address_type, [Validators.required]]
        });
      } else {
        return this.fb.group({
          address_1:[data?.address_1 ? data?.address_1 : ''],
          address_2:[data?.address_2 ? data?.address_2 : ''],
          house_number: [data?.house_number ? data?.house_number : ''],
          locality: [data?.locality ? data?.locality : ''],
          landmark: [data?.landmark ? data?.landmark : ''],
          street: [data?.street ? data?.street : ''],
          sub_district: [data?.sub_district ? data?.sub_district : ''],
          district: [data?.district ? data?.district : '', [Validators.required]],
          pincode: [data?.pincode ? data?.pincode : '', [Validators.required, Validators.minLength(6), Validators.maxLength(6), Validators.pattern('^[0-9][0-9]{5}$')]],
          state: [data?.state?.id ? data?.state?.id : '', [Validators.required, Validators.min(1)]],
          city: [data?.city ? data?.city : '', [Validators.required]],
          confirm_address: [data?.confirm_address, [Validators.required]],
          id: [data.id],
          address_type: [data?.address_type == 'Aadhar' ? 'KYC' : data?.address_type, [Validators.required]]
        });
      }
    } else {
      return this.fb.group({
        address_1:[''],
        address_2:[''],
        house_number: [''],
        locality: [''],
        landmark: [''],
        street: [''],
        sub_district: [''],
        district: ['', [Validators.required]],
        pincode: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6), Validators.pattern('^[0-9][0-9]{5}$')]],
        state: ['', [Validators.required, Validators.min(1)]],
        city: ['', [Validators.required, Validators.min(0)]],
        id: [null],
        confirm_address: [false, [Validators.required]],
        address_type: ['Manual', [Validators.required]]
      });
    }
  }

  checkStatus(data) {
    return data.value
  }

  checkRadio(id) {
    for (let i = 0; i < this.addrPrrof.controls.length; i++) {
      if (i !== id) {
        this.addrPrrof.controls[i].get('confirm_address').setValue(false, { emitEvent: false });
      }
      // else{
      //   this.addrPrrof.controls[i].get('confirm_address').setValue(true);
      // }
    }
  }


  // Get Customer Details:
  getCustomerDetails() {
    this.cardLoader = true;
    if (this.isEdit) {
      this.getDistributotrsList()
      this.getStates();
    }
    this.http.getCustomersDetails(this._currCustomerId).subscribe((res: any) => {
      if (res?.success) {
        this._currCustomerData = res?.data;
        this.getDistributotrsList(res?.data.distributor[0]?.distributor_firm_name)
        this.finalDocMaster = res?.data?.kycdocument;
        this.customerForm.get('full_name').patchValue(this._currCustomerData?.first_name ? this._currCustomerData?.first_name + ' ' + (this._currCustomerData?.middle_name ? this._currCustomerData?.middle_name + ' ' + (this._currCustomerData?.last_name ? this._currCustomerData?.last_name : ' ') : (this._currCustomerData?.last_name ? this._currCustomerData?.last_name : ' ')) : (this._currCustomerData?.middle_name ? this._currCustomerData?.middle_name + ' ' + (this._currCustomerData?.last_name ? this._currCustomerData?.last_name : ' ') : (this._currCustomerData?.last_name ? this._currCustomerData?.last_name : ' ')))

        this.customerForm.get('firm_code').patchValue(this._currCustomerData?.customer_code)
        if (this._currCustomerData?.address_mapping?.length > 0) {
          this._currCustomerData?.address_mapping.forEach(element => {
            this.addNewAddress(element)
          });
        }

        this.customerForm.get('email').patchValue(this._currCustomerData?.email ? this._currCustomerData?.email : '')
        this.customerForm.get('phone_no').patchValue(this._currCustomerData?.mobile_number ? this._currCustomerData?.mobile_number : '')
        this.customerForm.get('alt_phone_no').patchValue(this._currCustomerData?.alternate_mobile_number ? this._currCustomerData?.alternate_mobile_number : '')
        this.customerForm.get('dob').patchValue(this._currCustomerData?.customer_other_detail?.dob ? this._currCustomerData?.customer_other_detail?.dob : '')
        this.customerForm.get('occupation').patchValue(this._currCustomerData?.customer_other_detail?.occupation ? this._currCustomerData?.customer_other_detail?.occupation : '')
        this.customerForm.get('relation_type').patchValue(this._currCustomerData?.customer_other_detail?.relationship_type ? this._currCustomerData?.customer_other_detail?.relationship_type : '')
        this.customerForm.get('relation_name').patchValue(this._currCustomerData?.customer_other_detail?.relationship_name ? this._currCustomerData?.customer_other_detail?.relationship_name : '')
        this.customerForm.get('firm_name').patchValue(this._currCustomerData?.distributor[0]?.distributor_firm_id ? this._currCustomerData?.distributor[0]?.distributor_firm_id : '')
        // Patch Bank Details:
        this.customerForm.get('account_holder_name').patchValue(this._currCustomerData?.bank?.account_holder_name ? this._currCustomerData?.bank?.account_holder_name : '')
        this.customerForm.get('bank_name').patchValue(this._currCustomerData?.bank?.bank_name ? this._currCustomerData?.bank?.bank_name : '')
        this.customerForm.get('ac_number').patchValue(this._currCustomerData?.bank?.account_number ? this._currCustomerData?.bank?.account_number : '')
        this.customerForm.get('ifsc_code').patchValue(this._currCustomerData?.bank?.ifsc_code ? this._currCustomerData?.bank?.ifsc_code : '')
        this.customerForm.get('branch').patchValue(this._currCustomerData?.bank?.branch ? this._currCustomerData?.bank?.branch : '')
        this.customerForm.get('upi_id').patchValue(this._currCustomerData?.bank?.primary_upi ? this._currCustomerData?.bank?.primary_upi : '')
        this.customerForm.get('aadhar_no').patchValue(this._currCustomerData?.kycdetail?.aadhar_no ? this._currCustomerData?.kycdetail?.aadhar_no : '')
        this.customerForm.get('pan_no').patchValue(this._currCustomerData?.kycdetail?.pan_no ? this._currCustomerData?.kycdetail?.pan_no : '')
        this.cardLoader = false
      } else {
        this.message.error(res?.message)
        this.cardLoader = false

      }

    })
  }



  // Submit Button API Call
  submitCustomerDetails() {
    this.isDirty = false;
    if (this.isEdit) {
      let formData = new FormData
      formData.append('customer_id', this._currCustomerId)
      formData.append('customer_full_name', this.customerForm.get('full_name').value);
      formData.append('firm_name', this.customerForm.get('firm_name').value);
      formData.append('addr_proof', JSON.stringify(this.customerForm.get('addrPrrof').value));
      formData.append('email', this.customerForm.get('email').value)
      formData.append('mobile', this.customerForm.get('phone_no').value)
      formData.append('alternate_mobile_number', this.customerForm.get('alt_phone_no').value)
      formData.append('dob', moment(this.customerForm.get('dob').value).format("YYYY-MM-DD"))
      formData.append('relationship_type', this.customerForm.get('relation_type').value)
      formData.append('relationship_name', this.customerForm.get('relation_name').value)
      formData.append('occupation', this.customerForm.get('occupation').value)
      // bank data

      formData.append('account_holder_name', this.customerForm.get('account_holder_name').value)
      formData.append('bank_name', this.customerForm.get('bank_name').value)
      formData.append('account_number', this.customerForm.get('ac_number').value)
      formData.append('ifsc_code', this.customerForm.get('ifsc_code').value)
      formData.append('branch', this.customerForm.get('branch').value)
      formData.append('primary_upi', this.customerForm.get('upi_id').value)
      formData.append('adhar_number', this.customerForm.get('aadhar_no').value ? this.customerForm.get('aadhar_no').value : '');
      formData.append('pan_no', this.customerForm.get('pan_no').value ? this.customerForm.get('pan_no').value : '');
      this.saveBtnLoader = true
      this.http.addEditCustomerDetails(formData).subscribe((res: any) => {
        if (res?.success) {
          this.saveBtnLoader = false
          this.message.success(res?.message);
          this.getCustomerDetails()
        } else {
          this.message.error(res?.message)
          this.saveBtnLoader = false
          this.getCustomerDetails()
        }
      }, error => {
        this.saveBtnLoader = false
      })
    } else {
      let formData = new FormData
      formData.append('customer_full_name', this.customerForm.get('full_name').value);
      formData.append('firm_name', this.customerForm.get('firm_name').value);
      formData.append('email', this.customerForm.get('email').value)
      formData.append('mobile', this.customerForm.get('phone_no').value);
      formData.append('addr_proof', JSON.stringify(this.customerForm.get('addrPrrof').value));
      formData.append('alternate_mobile_number', this.customerForm.get('alt_phone_no').value)
      formData.append('dob', moment(this.customerForm.get('dob').value).format("YYYY-MM-DD"))
      formData.append('relationship_type', this.customerForm.get('relation_type').value)
      formData.append('relationship_name', this.customerForm.get('relation_name').value)
      formData.append('occupation', this.customerForm.get('occupation').value)
      formData.append('account_holder_name', this.customerForm.get('account_holder_name').value)
      formData.append('bank_name', this.customerForm.get('bank_name').value)
      formData.append('account_number', this.customerForm.get('ac_number').value)
      formData.append('ifsc_code', this.customerForm.get('ifsc_code').value)
      formData.append('branch', this.customerForm.get('branch').value)
      formData.append('primary_upi', this.customerForm.get('upi_id').value);
      formData.append('adhar_number', this.customerForm.get('aadhar_no').value ? this.customerForm.get('aadhar_no').value : '');
      formData.append('pan_no', this.customerForm.get('pan_no').value ? this.customerForm.get('pan_no').value : '');
      this.saveBtnLoader = true
      this.http.addEditCustomerDetails(formData).subscribe((res: any) => {
        if (res?.success) {
          this.message.success(res?.message);
          this.saveBtnLoader = false;
          // this.getCustomerDetails()
        } else {
          this.message.error(res?.message);
          this.saveBtnLoader = false
        }
      }, error => {
        this.saveBtnLoader = false
      })
    }
  }


  // List APIS
  getStates() {
    this.http.getStates().subscribe((res: any) => {
      if (res?.success) {
        this.states = res?.data
      } else {
        this.message.error(res?.message)
      }
    })
  }

  getDistributotrsList(search?) {
    let data = { 'page': 1, 'limit': 30 }
    if (search) {
      data['keyword'] = search
    }
    this.http.getDistributorsList(data).subscribe((res: any) => {
      this.distributorList = res?.data?.results
    })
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
        this.customerForm.get('branch').patchValue(res?.data?.BRANCH)
      });
    }, 800);

  }

  downloadDocument(item, item2?) {
    if (item2) {
      let arr = [item, item2]
      for (let i = 0; i < arr.length; i++) {
        let link = document.createElement('a');
        link.href = arr[i];
        link.target = '_blank';
        link.click();
        // window.open(arr[i])
      }
    } else {
      window.open(item)
    }
    window.close()
  }

}
