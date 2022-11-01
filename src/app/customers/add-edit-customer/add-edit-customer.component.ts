import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
import { Component, OnInit, SimpleChanges } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ComponentCanDeactivate } from 'src/app/shared/interfaces/component-can-deactivate';

@Component({
  selector: 'app-add-edit-customer',
  templateUrl: './add-edit-customer.component.html',
  styleUrls: ['./add-edit-customer.component.css']
})
export class AddEditCustomerComponent implements OnInit, ComponentCanDeactivate {
  //  Document Actions and Vars
  isModalVisible: boolean = false;
  modalAction: any;
  altMobileCheck : boolean = false;
  // Aadhar boolean:
  isAadharAvailable: boolean = false;
  currAddrProof: any
  currIdProof: any
  isDirty =false;
  // aadharMaster: any = []

  //kyc documents:
  // identityDocArray: any = []
  // addressDocArray: any = []
  finalDocMaster = []

  customerForm: FormGroup
  distributorList: any = []
  addr_proof_list: any = []
  id_proof_list: any = []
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
  canDeactivate(): boolean{
    return !this.isDirty
  };
  ngOnInit(): void {

    this.customerForm = this.fb.group({
      full_name: [null, [Validators.required, Validators.pattern('^[a-zA-Z \-\']+')]],
      firm_code: [null],
      firm_name: [null, [Validators.required]],
      // adddr_1: [null, [Validators.required]],
      // addr_2: [null, [Validators.required]],
      // city: [null, [Validators.required]],
      // state: [null, [Validators.required]],
      // pincode: [null, [Validators.minLength(6), Validators.maxLength(6), Validators.required]],
      phone_no: [null, [Validators.required, Validators.pattern('^[6-9][0-9]{9}$')]],
      email: ['', [Validators.required, Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-z]{2,4}$")],],
      alt_phone_no: [null, [Validators.required, Validators.pattern('^[6-9][0-9]{9}$')]],

      account_holder_name: [null, [Validators.required, Validators.pattern('^[a-zA-Z \-\']+')]],
      bank_name: [null, [Validators.required, Validators.pattern('^[a-zA-Z \-\']+')]],
      ac_number: [null, [Validators.required]],
      ifsc_code: [null, [Validators.required]],
      branch: [null, [Validators.required]],
      upi_id: [null, [Validators.required]],
      aadhar_no: ["", [Validators.minLength(12), Validators.maxLength(12)]],
      // isAadhar: ["true", [Validators.required]],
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
    // this.ngOnChanges()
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

  private addAddressControls(data?): FormGroup {
    if (data) {
      if (this.isEdit) {
        return this.fb.group({
          addr1: [data?.address_1, [Validators.required, Validators.min(1)]],
          addr2: [data?.address_2, [Validators.required, Validators.min(1)]],
          state: [data?.state?.id, [Validators.min(1)]],
          city: [data?.city, [Validators.required, Validators.min(0)]],
          confirm_address: true,
          pincode: [data?.pincode, [Validators.required, Validators.minLength(6), Validators.maxLength(6), Validators.pattern('^[0-9][0-9]{5}$')]],
          id: [data.id]
        });
      } else {
        return this.fb.group({
          addr1: [data?.address_1, [Validators.required, Validators.min(1)]],
          addr2: [data?.address_2, [Validators.required, Validators.min(1)]],
          state: [data?.state?.id, [Validators.min(1)]],
          city: [data?.city, [Validators.required, Validators.min(0)]],
          confirm_address: true,
          pincode: [data?.pincode,[Validators.required, Validators.minLength(6), Validators.maxLength(6), Validators.pattern('^[0-9][0-9]{5}$')]],
          id: [data.id]
        });
      }
    } else {
      return this.fb.group({
        addr1: [null, [Validators.required, Validators.min(1)]],
        addr2: [null, [Validators.required, Validators.min(1)]],
        state: [null, [Validators.min(1)]],
        city: [null, [Validators.required, Validators.min(0)]],
        pincode: [null, [Validators.required, Validators.minLength(6), Validators.maxLength(6), Validators.pattern('^[0-9][0-9]{5}$')]],
        confirm_address: false,
        id: [null]
      });
    }
  }






  // Get Customer Details:
  getCustomerDetails() {
    this.cardLoader = true;
    if (this.isEdit) {
      // this.customerForm.markAllAsTouched()
      this.getDistributotrsList();
      this.getStates();
      // this.getCustomerDocumentsMaster();
    }
    this.http.getCustomersDetails(this._currCustomerId).subscribe((res: any) => {
      if (res?.success) {
        this._currCustomerData = res?.data;
        this.finalDocMaster = res?.data?.kycdocument;
        console.log(this.finalDocMaster);

        this.customerForm.get('full_name').patchValue(this._currCustomerData?.first_name ? this._currCustomerData?.first_name + ' ' + (this._currCustomerData?.middle_name ? this._currCustomerData?.middle_name + ' ' + (this._currCustomerData?.last_name ? this._currCustomerData?.last_name : ' ') : ' ') : null)
        this.customerForm.get('firm_name').patchValue(this._currCustomerData?.distributor[0]?.distributor_firm_id)
        this.customerForm.get('firm_code').patchValue(this._currCustomerData?.customer_code)
        if (this._currCustomerData?.address_mapping?.length > 0) {
          this._currCustomerData?.address_mapping.forEach(element => {
            this.addNewAddress(element)
          });
        }
        // this.customerForm.get('adddr_1').patchValue(this._currCustomerData?.address_mapping?.address_1)
        // this.customerForm.get('addr_2').patchValue(this._currCustomerData?.address_mapping?.address_2)
        // this.customerForm.get('city').patchValue(this._currCustomerData?.address_mapping?.city)
        // this.customerForm.get('state').patchValue(this._currCustomerData?.address_mapping?.state?.id)
        // this.customerForm.get('pincode').patchValue(this._currCustomerData?.address_mapping?.pincode)
        this.customerForm.get('email').patchValue(this._currCustomerData?.email)
        this.customerForm.get('phone_no').patchValue(this._currCustomerData?.mobile_number)
        this.customerForm.get('alt_phone_no').patchValue(this._currCustomerData?.alternate_mobile_number)


        // Patch Bank Details:
        this.customerForm.get('account_holder_name').patchValue(this._currCustomerData?.bank?.account_holder_name ? this._currCustomerData?.bank?.account_holder_name : '')
        this.customerForm.get('bank_name').patchValue(this._currCustomerData?.bank?.bank_name ? this._currCustomerData?.bank?.bank_name : '')
        this.customerForm.get('ac_number').patchValue(this._currCustomerData?.bank?.account_number ? this._currCustomerData?.bank?.account_number : '')
        this.customerForm.get('ifsc_code').patchValue(this._currCustomerData?.bank?.ifsc_code ? this._currCustomerData?.bank?.ifsc_code : '')
        this.customerForm.get('branch').patchValue(this._currCustomerData?.bank?.branch ? this._currCustomerData?.bank?.branch : '')
        this.customerForm.get('upi_id').patchValue(this._currCustomerData?.bank?.primary_upi ? this._currCustomerData?.bank?.primary_upi : null)
        this.customerForm.get('aadhar_no').patchValue(this._currCustomerData?.kycdetail?.aadhar_no ? this._currCustomerData?.kycdetail?.aadhar_no : '')
        this.cardLoader = false
      } else {
        this.message.error(res?.message)
        this.cardLoader = false

      }

    })
  }



  // Submit Button API Call
  submitCustomerDetails() {
    console.log(this.customerForm.value);
      this.isDirty= false;
    if (this.isEdit) {
      let formData = new FormData
      formData.append('customer_id', this._currCustomerId)
      formData.append('customer_full_name', this.customerForm.get('full_name').value);
      formData.append('firm_name', this.customerForm.get('firm_name').value);
      console.log(this.customerForm.get('addrPrrof').value)
      formData.append('addr_proof', JSON.stringify(this.customerForm.get('addrPrrof').value));
      // formData.append('address_line_1', this.customerForm.get('adddr_1').value);
      // formData.append('address_line_2', this.customerForm.get('addr_2').value);
      // formData.append('city', this.customerForm.get('city').value);
      // formData.append('state', this.customerForm.get('state').value)
      // formData.append('pincode', this.customerForm.get('pincode').value)
      formData.append('email', this.customerForm.get('email').value)
      formData.append('mobile', this.customerForm.get('phone_no').value)
      formData.append('alternate_mobile_number', this.customerForm.get('alt_phone_no').value)

      // bank data
      formData.append('account_holder_name', this.customerForm.get('account_holder_name').value)
      formData.append('bank_name', this.customerForm.get('bank_name').value)
      formData.append('account_number', this.customerForm.get('ac_number').value)
      formData.append('ifsc_code', this.customerForm.get('ifsc_code').value)
      formData.append('branch', this.customerForm.get('branch').value)
      formData.append('primary_upi', this.customerForm.get('upi_id').value)
      formData.append('adhar_number', this.customerForm.get('aadhar_no').value ? this.customerForm.get('aadhar_no').value : '');
      this.saveBtnLoader = true
      this.http.addEditCustomerDetails(formData).subscribe((res: any) => {
        if (res?.success) {
          this.saveBtnLoader = false
        } else {
          this.message.error(res?.message)
          this.saveBtnLoader = false
        }
      },error=>{
        this.saveBtnLoader = false
      })
    } else {
      let formData = new FormData
      formData.append('customer_full_name', this.customerForm.get('full_name').value);
      formData.append('firm_name', this.customerForm.get('firm_name').value);
      // formData.append('address_line_1', this.customerForm.get('adddr_1').value);
      // formData.append('address_line_2', this.customerForm.get('addr_2').value);
      // formData.append('city', this.customerForm.get('city').value);
      // formData.append('state', this.customerForm.get('state').value)
      // formData.append('pincode', this.customerForm.get('pincode').value)
      formData.append('email', this.customerForm.get('email').value)
      formData.append('mobile', this.customerForm.get('phone_no').value)
      formData.append('alternate_mobile_number', this.customerForm.get('alt_phone_no').value)

      // bank data
      formData.append('account_holder_name', this.customerForm.get('account_holder_name').value)
      formData.append('bank_name', this.customerForm.get('bank_name').value)
      formData.append('account_number', this.customerForm.get('ac_number').value)
      formData.append('ifsc_code', this.customerForm.get('ifsc_code').value)
      formData.append('branch', this.customerForm.get('branch').value)
      formData.append('primary_upi', this.customerForm.get('upi_id').value);
      formData.append('adhar_number', this.customerForm.get('aadhar_no').value ? this.customerForm.get('aadhar_no').value : '');
      this.saveBtnLoader = true
      this.http.addEditCustomerDetails(formData).subscribe((res: any) => {
        if (res?.success) {
          this.saveBtnLoader = false;
          this.message.success(res?.message);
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

  getDistributotrsList() {
    this.http.getDistributorsList().subscribe((res: any) => {
      this.distributorList = res?.data?.results
    })
  }

  // getCustomerDocumentsMaster() {
  //   this.http.getCustomerDocumentMaster().subscribe((res: any) => {
  //     if (res?.success) {
  //       this.finalDocMaster = res?.data['Identity Proof']
  //       this.addressDocArray = res?.data['Address Proof']
  //       this.addressDocArray.forEach(element => {
  //         this.finalDocMaster.push(element)
  //       });
  //     }
  //   })
  // }

}










 //  Check Aadhar card exist? After patching the values of bank in  get customer method
//  if (this._currCustomerData?.kycdetail?.aadhar_no?.length > 0) {
//   this.isAadharAvailable = true
//   this.customerForm.get('isAadhar').patchValue('true')
//   this.customerForm.get('aadhar_no').patchValue(this._currCustomerData?.kycdetail?.aadhar_no ? this._currCustomerData?.kycdetail?.aadhar_no : '')
//   this.updateValidators('true', 'aadhar', 'component')
// } else {
//   this.isAadharAvailable = false
//   this.customerForm.get('isAadhar').patchValue('false')
//   this.updateValidators('false', 'aadhar', 'component')
// }

// 


 // updateValidators(check, type?, check2?) {
  //   switch (type) {
  //     case 'aadhar':
  //       if (check == 'false') {
  //         this.customerForm.get('aadhar_no').disable();
  //         this.customerForm.get('aadhar_no').clearValidators();
          // this.customerForm.get('addr_proof').setValidators(Validators.required)
          // this.customerForm.get('id_proof').setValidators(Validators.required)
          // this.customerForm.get('addr_proof').markAsUntouched()
          // this.customerForm.get('id_proof').markAsUntouched()
    //       this.customerForm.updateValueAndValidity();

    //     } else if (check == 'true') {

    //       // this.customerForm.get('isAadhar').patchValue('true')
    //       this.customerForm.get('aadhar_no').enable();
    //       this.customerForm.get('aadhar_no').markAsUntouched()
    //       this.customerForm.get('aadhar_no').setValidators([Validators.minLength(12), Validators.maxLength(12), Validators.required]);
    //       this.customerForm.updateValueAndValidity();
    //     }
    //     break;

    //   default:
    //     break;
    // }

  //   const invalid = [];
  //   const controls = this.customerForm.controls;
  //   for (const name in controls) {
  //     if (controls[name].invalid) {
  //       invalid.push(name);
  //     }
  //   }

  // }