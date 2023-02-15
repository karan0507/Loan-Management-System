import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
// import { NzMessageService } from 'ng-zorro-antd';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpService } from 'src/app/shared/services/http.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-edit-auth-user',
  templateUrl: './add-edit-auth-user.component.html',
  styleUrls: ['./add-edit-auth-user.component.css']
})
export class AddEditAuthUserComponent implements OnInit {
  [x: string]: any;
  authUserForm: FormGroup
  addr_proof: any = []
  id_proof: any = []
  currAuthUserId: any;
  currAuthUserDetails: any;
  currDistributorFirmId: any;
  isEdit: boolean = false;
  api_loader = {
    card: false,
    button: false
  }
  isDirty: boolean = false;
  designationList: any = []
  states: any = []
  // Documents:
  finalDocMaster: any = [];
  modalAction: any;
  _currDocumentData: any;
  constructor(private fb: FormBuilder, private http: HttpService, private acroute: ActivatedRoute, private router: Router,
    private gloabl: GlobalServicesService, private message: NzMessageService) { }

  ngOnInit(): void {
    this.authUserForm = this.fb.group({
      full_name: [null, [Validators.required, Validators.pattern('^[a-zA-Z \-\']+')]],
      addr_1: [null],
      addr_2: [null],
      city: [null],
      state: [null],
      pincode: [null, [Validators.minLength(6), Validators.maxLength(6), Validators.pattern('^[0-9][0-9]{5}$')]],
      phone_no: [null, [Validators.pattern('^[6-9][0-9]{9}$')]],
      designation: [null],
      email: ['', [Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-z]{2,4}$")]],
      password: [null],
      confirm_password: [null],
    })

    this.acroute.params.subscribe((param: any) => {
      if (param['id']) {
        this.currDistributorFirmId = param['id'];
      }
    })

    this.acroute.queryParams.subscribe((res: any) => {
      if (res['id']) {
        this.currAuthUserId = res['id'];
        this.isEdit = true
        this.getAuthorizedUserDetails()
      } else {
        this.isEdit = false;
      }
    })
  }

  getAuthorizedUserDetails() {
    if (this.isEdit) {
      this.getDesignations()
      this.getStates()
    }
    this.http.getAuthUserDetails(this.currAuthUserId).subscribe((res: any) => {
      this.currAuthUserDetails = res?.data;
      this.finalDocMaster = this.currAuthUserDetails?.kyc_documents
      this.authUserForm.get('full_name').patchValue(this.currAuthUserDetails?.full_name)
      this.authUserForm.get('addr_1').patchValue(this.currAuthUserDetails?.address_line_1)
      this.authUserForm.get('addr_2').patchValue(this.currAuthUserDetails?.address_line_2)
      this.authUserForm.get('city').patchValue(this.currAuthUserDetails?.city)
      this.authUserForm.get('state').patchValue(this.currAuthUserDetails?.state)
      this.authUserForm.get('pincode').patchValue(this.currAuthUserDetails?.pincode)
      this.authUserForm.get('phone_no').patchValue(this.currAuthUserDetails?.mobile)
      this.authUserForm.get('designation').patchValue(this.currAuthUserDetails?.distributor_user_designation?.distributor_user_designation_id)
      this.authUserForm.get('email').patchValue(this.currAuthUserDetails?.email)
    })

  }

  getDesignations() {
    let data = {
      'dropdown_for': 'distributor',
      'field_name': 'designation'
    }
    this.http.getDistUserDesignation(data).subscribe((res: any) => {
      if (res?.success) {
        this.designationList = res?.data
      }
    })
  }

  submitFormDetails() {
    this.api_loader['button'] = true
    let form = new FormData();
    if (this.isEdit) {
      form.append('distributor_user', this.currAuthUserId)
    }
    form.append('full_name', this.authUserForm.get('full_name').value)
    form.append('mobile', this.authUserForm.get('phone_no').value ? this.authUserForm.get('phone_no').value : '')
    form.append('email', this.authUserForm.get('email').value ? this.authUserForm.get('email').value : '')
    form.append('address_line_1', this.authUserForm.get('addr_1').value ? this.authUserForm.get('addr_1').value : '')
    form.append('address_line_2', this.authUserForm.get('addr_2').value ? this.authUserForm.get('addr_2').value : '')
    form.append('city', this.authUserForm.get('city').value ? this.authUserForm.get('city').value : '')
    form.append('state', this.authUserForm.get('state').value ? this.authUserForm.get('state').value : '')
    form.append('designation', this.authUserForm.get('designation').value ? this.authUserForm.get('designation').value : '')
    form.append('pincode', this.authUserForm.get('pincode').value ? this.authUserForm.get('pincode').value : '')
    form.append('distributor_firm', this.currDistributorFirmId ? this.currDistributorFirmId : '')
    if (!this.isEdit) {
      form.append('password', this.authUserForm.get('password').value)
      form.append('confirm_password', this.authUserForm.get('confirm_password').value)
    }
    this.http.addEditAuthUserData(form).subscribe((res: any) => {
      if (res.success) {
        this.message.success(res.message);
        this.api_loader['button'] = false
        if (!this.isEdit) {
          this.currAuthUserId = res.data.id
          this.router.navigate([`/distributors/view-distributor/` + this.currDistributorFirmId + `/edit-auth-user`], { queryParams: { id: res.data.id } })
          this.getAuthorizedUserDetails()
          this.isEdit = true
        } else {
          this.getAuthorizedUserDetails()
        }

      } else {
        this.message.error(res.message)
        this.api_loader['button'] = false
      }
    }, error => {
      this.api_loader['button'] = false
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

}
