import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { Observable } from 'rxjs';
import { HttpService } from 'src/app/shared/services/http.service';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-add-branch',
  templateUrl: './add-branch.component.html',
  styleUrls: ['./add-branch.component.css']
})
export class AddBranchComponent implements OnInit {

  addBranchForm: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpService, private message: NzMessageService, private route: Router,
    private acRoute: ActivatedRoute) {
  }

  isEditMode: boolean;
  ngOnInit(): void {
    this.addBranchForm = this.fb.group({
      branchName: ['', [Validators.required]],
      addressLine1: ['', [Validators.required]],
      addressLine2: ['', [Validators.required]],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      pinCode: ['', [Validators.required]],
      contactNum: ['', [Validators.required]],
      branchCode: [{ value: '', disabled: true }],
      assignPincodes: [{ value: '' }],
      status: ['', [Validators.required]]
    });

    this.getStates();

    this.route.url.includes('/edit-branch') ? this.isEditMode = true : this.isEditMode = false;
    this.setValuesForEdit();
  }

  isOkLoading: boolean = false;

  handleOk(): void {
    this.isOkLoading = true;
    let formData = new FormData();
    formData.append('branch_name', this.addBranchForm.get('branchName').value);
    formData.append('address_line_1', this.addBranchForm.get('addressLine1').value);
    formData.append('address_line_2', this.addBranchForm.get('addressLine2').value);
    formData.append('city', this.addBranchForm.get('city').value);
    formData.append('state', this.addBranchForm.get('state').value);
    formData.append('pincode', this.addBranchForm.get('pinCode').value);
    formData.append('branch_contact_number', this.addBranchForm.get('contactNum').value);
    formData.append('is_active', this.addBranchForm.get('status').value == "Active" ? 'active' : 'inActive');

    this.isEditMode ? formData.append('branch_id', this.editId) : '';
    this.http.addNewBranch(formData).subscribe(res => {
      if (res?.success) {
        this.isOkLoading = false;
        this.message.success(res?.message);
        this.route.navigate(['/masters/branches'])
      } else {
        this.message.error(res?.message);
        this.isOkLoading = false;
      }
    });
  }

  onCancel(e: MouseEvent): void {
    this.onReset(e);

    this.route.navigate(['/masters/branches'])
  }

  editId: any;
  pincodeList: any[];
  cardLoader: boolean = false;
  setValuesForEdit() {
    if (!this.isEditMode) {
      return;
    }
    this.cardLoader = true;
    this.acRoute.queryParams.subscribe((res: any) => {
      if (res?.id) this.editId = res.id;
    });
    this.http.getSpecificBranch(this.editId).subscribe(res => {
      this.cardLoader = false;
      if (res?.success) {
        const data = res?.data;
        this.addBranchForm.get('branchName').setValue(data.branch_name);
        this.addBranchForm.get('addressLine1').setValue(data.address_line_1);
        this.addBranchForm.get('addressLine2').setValue(data.address_line_2);
        this.addBranchForm.get('city').setValue(data.city);
        this.addBranchForm.get('state').setValue(data.state.id);
        this.addBranchForm.get('pinCode').setValue(data.pincode);
        this.addBranchForm.get('contactNum').setValue(data.branch_contact_number);
        this.addBranchForm.get('status').setValue(data.status);
        this.addBranchForm.get('branchCode').setValue(data.branch_code);
        this.pincodeList = data.pincodes_assigned;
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

  onReset(e: MouseEvent) {
    e.preventDefault();
    this.addBranchForm.reset();
    for (const key in this.addBranchForm.controls) {
      if (this.addBranchForm.controls.hasOwnProperty(key)) {
        this.addBranchForm.controls[key].markAsPristine();
        this.addBranchForm.controls[key].updateValueAndValidity();
      }
    }
  }

  onDownloadSampleFile() {
    const generateloader = this.message.loading('Generating File..', { nzDuration: 0 }).messageId;
    this.http.downloadSampleFile().subscribe(data => {
      saveAs(data, `Sample_file.xlsx`);
      const generateloader = this.message.loading('Generating File..', { nzDuration: 0 }).messageId;
      this.message.remove(generateloader);
    })
  }

  onExportPincodes() {
    const generateloader = this.message.loading('Generating File..', { nzDuration: 0 }).messageId;
    this.http.exportPincodes(this.editId).subscribe(data => {
      if (data?.success) {
        saveAs(data, `Pincode_exported.xlsx`)
        this.message.remove(generateloader);
      } else {
        this.message.remove(generateloader);
        this.message.error(data?.message);
      }
     
    })
  }

  fileToUpload: File = null;

  onFileSelect(files: FileList) {
    const verifyloader = this.message.loading('Verifying File..', { nzDuration: 0 }).messageId;
    this.fileToUpload = files.item(0);
    const formData: FormData = new FormData();
    formData.append('file', this.fileToUpload, this.fileToUpload.name);
    formData.append('branch_id', this.editId);
    this.http.validatePincodesFile(formData).subscribe(res=>{
      if (res?.success) {
        this.message.remove(verifyloader);
        this.message.success(res?.message);
        const uploadFile = this.message.loading('Uploading File..', { nzDuration: 0 }).messageId;
        this.http.uploadPincodesFile(formData).subscribe(res=>{
          if (res?.success) {
            this.message.remove(uploadFile);
            this.message.success(res?.message);
          } else {
            this.message.remove(uploadFile);
            this.message.error(res?.message);
          }
        })
      } else {
        this.message.remove(verifyloader);
        this.message.error(res?.message);
      }
    })
  }


}