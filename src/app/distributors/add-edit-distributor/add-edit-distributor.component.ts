import { MapsAPILoader } from '@agm/core';
import { Component, OnInit, HostListener, ElementRef, NgZone, ViewChild } from '@angular/core';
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
  // Edit Jeweller Partner Vars
  currentDistributorID: any
  isEdit: boolean = false;
  currentDistributorDetials
  switchValue: boolean = false;
  branchList: any = [];
  isAddNewBankAcc: boolean = false;
  lat: any;
  lng: any;

  latitude: number = 17.6929657;
  longitude: number = 74.0055781;
  zoom: number = 60;
  address: string;
  invoiceListData: any = []
  invoiceDetailsForm: FormGroup;
  isInvoiceModal: boolean = false;
  private geoCoder;

  @ViewChild('search')
  public searchElementRef: ElementRef;

  constructor(private fb: FormBuilder, private http: HttpService, private message: NzMessageService, private router: Router,
    private ac_route: ActivatedRoute, private mapsAPILoader: MapsAPILoader, private ngZone: NgZone) {
  }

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
      firm_code: ['', { disabled: true }],
      firm_name: [''],
      firm_type: [''],
      address_line_1: [''],
      address_line_2: [''],
      city: [''],
      state: [''],
      tan_number: [''],
      pincode: ['', [Validators.minLength(6), Validators.maxLength(6), Validators.pattern('^[0-9][0-9]{5}$')]],
      mobile: ['', [Validators.pattern('^[6-9][0-9]{9}$')]],
      email: ['', [Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-z]{2,4}$")],],
      lat: [''],
      long: [''],
      license: [''],
      radius: ['', [Validators.pattern("^[0-9]*$")]],
      // license_copy: [''],
      branchId: [''],
      lenders_assigned: [''],
      bankacc_array: this.fb.array([]),
      daily_credit_limit: ['', [Validators.required, Validators.min(1)]],
      max_appr_limit: ['', [Validators.required, Validators.min(1)]],
      no_disbursement: ['', [Validators.required, Validators.min(0)]],
      overall_credit: ['', [Validators.required, Validators.min(1)]],

      // distributorpercent:['']
      // switch: [false]
    })


    this.mapsAPILoader.load().then(() => {
      this.setCurrentLocation();
      this.geoCoder = new google.maps.Geocoder;

      let autocomplete = new google.maps.places.Autocomplete(this.searchElementRef.nativeElement);
      autocomplete.addListener("place_changed", () => {
        this.ngZone.run(() => {
          //get the place result
          let place: google.maps.places.PlaceResult = autocomplete.getPlace();

          //verify result
          if (place.geometry === undefined || place.geometry === null) {
            return;
          }
          //set latitude, longitude and zoom
          if (place.geometry.location.lat() && place.geometry.location.lng()) {
            this.distributorForm.get('lat').patchValue(place.geometry.location.lat())
            this.distributorForm.get('long').patchValue(place.geometry.location.lng())
            this.latitude = place.geometry.location.lat();
            this.longitude = place.geometry.location.lng();
          }

          this.zoom = 12;
        });
      });
    })
  }


  private setCurrentLocation() {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        this.latitude = position.coords.latitude;
        this.longitude = position.coords.longitude;
        this.zoom = 8;
        this.getAddress(this.latitude, this.longitude);
      });
    }
  }

  getAddress(latitude, longitude) {
    this.geoCoder.geocode({ 'location': { lat: latitude, lng: longitude } }, (results, status) => {
      if (status === 'OK') {
        if (results[0]) {
          this.zoom = 12;
          this.address = results[0].formatted_address;
        } else {
          window.alert('No results found');
        }
      } else {
        window.alert('Geocoder failed due to: ' + status);
      }

    });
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
    let temp = FormGroup
    return form.controls.bankacc_array.controls;
  }

  private addBankControls(data?): FormGroup {
    if (data) {
      if (this.isEdit) {
        return this.fb.group({
          account_holder_name: [data?.account_holder_name],
          bank_name: [data?.bank_name],
          account_number: [data?.account_number],
          ifsc_code: [data?.ifsc_code],
          branch: [data?.branch],
          id: [data.id],
          bank_document_status: [data?.bank_document_status],
          remarks: [data?.remarks],
          upload_cheque: [data?.upload_cheque],
          primary_bank_account: [data?.primary_bank_account]
        });
      } else {
        return this.fb.group({
          account_holder_name: [data?.account_holder_name],
          bank_name: [data?.bank_name],
          account_number: [data?.account_number],
          ifsc_code: [data?.ifsc_code],
          branch: [data?.branch],
          id: [data.id],
          bank_document_status: [data?.bank_document_status],
          remarks: [data?.remarks],
          upload_cheque: [data?.upload_cheque],
          primary_bank_account: [data?.primary_bank_account]
        });
      }
    } else {
      return this.fb.group({
        account_holder_name: [''],
        bank_name: [''],
        account_number: [''],
        ifsc_code: [''],
        branch: [''],
        primary_bank_account: [false]

      });
    }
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

  _currAddData:any;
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
    data.append('mobile', this.distributorForm.get('mobile').value ? this.distributorForm.get('mobile').value : '');
    data.append('email', this.distributorForm.get('email').value ? this.distributorForm.get('email').value : '');
    data.append('pan_number', this.distributorForm.get('tan_number').value ? this.distributorForm.get('tan_number').value : '');
    data.append('latitude', this.distributorForm.get('lat').value);
    data.append('longitude', this.distributorForm.get('long').value);
    data.append('radius', this.distributorForm.get('radius').value);
    data.append('firm_gst_number', this.distributorForm.get('license').value);
    // data.append('license_copy', this._currentFileName);
    data.append('distributor_firm_branch', JSON.stringify([this.distributorForm.get('branchId').value]));
    data.append('lenders_assigned', JSON.stringify([this.distributorForm.get('lenders_assigned').value]));
    data.append('add_bank_account', JSON.stringify(this.distributorForm.get('bankacc_array').value))

    data.append('daily_credit_limit', this.distributorForm.get('daily_credit_limit').value ? this.distributorForm.get('daily_credit_limit').value : '');
    data.append('overall_credit_limit', this.distributorForm.get('overall_credit').value ? this.distributorForm.get('overall_credit').value : '');
    data.append('number_of_disbursements_per_day', this.distributorForm.get('no_disbursement').value ? this.distributorForm.get('no_disbursement').value : '');
    data.append('maximum_loan_amount_per_customer', this.distributorForm.get('max_appr_limit').value ? this.distributorForm.get('max_appr_limit').value : '');
    // data.append('is_active', this.distributorForm.get('switch').value ? 'Active' : 'Inactive')

    this.http.addEditDistributor(data).subscribe((res: any) => {
      if (res?.success) {
        this.message.success(res?.message);
        this.loadBtn = false;
        this.currentDistributorID = res.data.distributor_firm_id;
        this.getDistributorsDetaisl();
        
        // this.router.navigateByUrl('/distributors')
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
    this.cardLoader = true;
    // this.distributorForm.reset()
    this.getFirmType();
    this.getStates();
    this.getBranches()
    this.getLenderList()
    this.http.getDistributorsDetails(this.currentDistributorID).subscribe((res: any) => {
      if (res?.success) {
        this.distributorForm.markAllAsTouched()
        this.currentDistributorDetials = res?.data
        this.invoiceListData = res.data.invoice_codes
        this.finalDocMaster = this.currentDistributorDetials?.documents
        this.distributorForm.get('firm_code').patchValue(this.currentDistributorDetials.firm_code ? this.currentDistributorDetials.firm_code : '')
        this.distributorForm.get('firm_name').patchValue(this.currentDistributorDetials.firm_name ? this.currentDistributorDetials.firm_name : '')
        this.distributorForm.get('firm_type').patchValue(this.currentDistributorDetials?.firm_type ? this.currentDistributorDetials?.firm_type : '')
        this.distributorForm.get('address_line_1').patchValue(this.currentDistributorDetials?.full_address ? this.currentDistributorDetials?.full_address?.address_line_1 : '')
        this.distributorForm.get('address_line_2').patchValue(this.currentDistributorDetials?.full_address ? this.currentDistributorDetials?.full_address?.address_line_2 : '')
        this.distributorForm.get('city').patchValue(this.currentDistributorDetials?.full_address ? this.currentDistributorDetials?.full_address?.city : '')
        this.distributorForm.get('state').patchValue(this.currentDistributorDetials?.full_address?.state_id ? this.currentDistributorDetials?.full_address?.state_id : '')
        // if (typeof (this.currentDistributorDetials?.full_address?.state) == 'string') {
        //   this.states.forEach((element: any) => {
        //     if (element.name == this.currentDistributorDetials?.full_address?.state) {
        //       this.distributorForm.get('state').patchValue(element.id)
        //     }
        //   });
        // }else{
        //   this.distributorForm.get('state').patchValue(this.currentDistributorDetials?.full_address ? this.currentDistributorDetials?.full_address?.state : '')
        // }

        this.distributorForm.get('license').patchValue(this.currentDistributorDetials?.firm_gst_number ? this.currentDistributorDetials?.firm_gst_number : '')
        this.distributorForm.get('lat').patchValue(this.currentDistributorDetials?.latitude ? this.currentDistributorDetials?.latitude : '')
        this.distributorForm.get('long').patchValue(this.currentDistributorDetials?.longitude ? this.currentDistributorDetials?.longitude : '')
        this.distributorForm.get('radius').patchValue(this.currentDistributorDetials?.radius ? this.currentDistributorDetials?.radius : '')
        // this.distributorForm.get('license_copy').patchValue(this.currentDistributorDetials?.firm_license_copy ? this.currentDistributorDetials?.firm_license_copy : '')
        this.distributorForm.get('branchId').patchValue(this.currentDistributorDetials?.branch_assigned?.branch_name ? this.currentDistributorDetials?.branch_assigned?.branch_name : '')
        this.distributorForm.get('lenders_assigned').patchValue(this.currentDistributorDetials?.lender_details ? this.currentDistributorDetials?.lender_details[0]?.lender_assigned?.lenders_assigned_id : '')



        this.distributorForm.get('pincode').patchValue(this.currentDistributorDetials?.full_address ? this.currentDistributorDetials?.full_address?.pincode : '')
        this.distributorForm.get('mobile').patchValue(this.currentDistributorDetials?.firm_contact_details?.mobile ? this.currentDistributorDetials?.firm_contact_details?.mobile : '')
        this.distributorForm.get('email').patchValue(this.currentDistributorDetials?.firm_contact_details?.email ? this.currentDistributorDetials?.firm_contact_details?.email : '')
        this.distributorForm.get('tan_number').patchValue(this.currentDistributorDetials?.pan_number ? this.currentDistributorDetials?.pan_number : '')

        this.bankacc_array.clear();
        if (this.currentDistributorDetials?.bank_details) {
          this.currentDistributorDetials?.bank_details.forEach(element => {
            this.addNewBankDetails(element)
          });
        } else {
          this.addNewBankDetails()
        }
        // Other Details 
        this.distributorForm.get('daily_credit_limit').patchValue(this.currentDistributorDetials?.credit_limits?.daily_credit_limit ? this.currentDistributorDetials?.credit_limits?.daily_credit_limit : '')
        this.distributorForm.get('max_appr_limit').patchValue(this.currentDistributorDetials?.credit_limits ? this.currentDistributorDetials?.credit_limits?.maximum_loan_amount_per_customer : '')
        this.distributorForm.get('no_disbursement').patchValue(this.currentDistributorDetials?.credit_limits ? this.currentDistributorDetials?.credit_limits?.number_of_disbursements_per_day : '')
        this.distributorForm.get('overall_credit').patchValue(this.currentDistributorDetials?.credit_limits ? this.currentDistributorDetials?.credit_limits?.overall_credit_limit : '')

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
    if (this.distributorForm.controls.bankacc_array.value[data]?.id) {
      return true
    } else {
      return false
    }

  }

  checkRadio(id) {

    for (let i = 0; i < this.bankacc_array.controls.length; i++) {

      if (i !== id) {
        this.bankacc_array.controls[i].get('primary_bank_account').setValue(false, { emitEvent: false });
      }
    }
  }

  _currentInvoiceId: any
  createInvoiceForm(data?) {
    if (data?.id) {
      this._currentInvoiceId = data.id
    }
    this.invoiceDetailsForm = this.fb.group({
      prefix_invoice: [data?.invoice_pre_code ? data?.invoice_pre_code : '', [Validators.required]],
      suffix_invoice: [data?.invoice_suf_code ? data?.invoice_suf_code : '', [Validators.required]],
      is_invoice_active: [data?.is_active ? data?.is_active : '', [Validators.required]],
    })
    console.log(this.invoiceDetailsForm.value);

  }

  handleCancel() {
    this.isModalVisible = false
    this.isInvoiceModal = false;
    this._currentInvoiceId = null
    this.invoiceDetailsForm.reset();
  }

  btnLoader: boolean = false;
  handleSubmit() {
    var regex = this.invoiceDetailsForm.get('suffix_invoice').value.substr(this.invoiceDetailsForm.get('suffix_invoice').value.length - 1);
    console.log(regex, typeof (regex), /^\d+$/.test(regex));
    if (!(/^\d+$/.test(regex))) {
      this.message.error('Your Suffix should end with a number')
      return;
    }
    let form = new FormData();
    form.append('distributor_firm', this.currentDistributorID)
    form.append('invoice_pre_code', this.invoiceDetailsForm.get('prefix_invoice').value)
    form.append('invoice_suf_code', this.invoiceDetailsForm.get('suffix_invoice').value)
    form.append('is_active', this.invoiceDetailsForm.get('is_invoice_active').value ? 'True' : 'False')
    this.btnLoader = true
    let url = this._currentInvoiceId ? this.http.editDistributorInvoiceSerial(form, this._currentInvoiceId) : this.http.addDistributorInvoiceSerial(form)
    url.subscribe((res: any) => {
      if (res.success) {
        this.message.success(res.message)
        this.btnLoader = false
        this.getDistributorsDetaisl()
        this.handleCancel()
      } else {
        this.message.error(res.message)
        this.btnLoader = false
        this.handleCancel()
      }
    },error=>{
      this.btnLoader = false
      this.handleCancel()
    })
  }
}
