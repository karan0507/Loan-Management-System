import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { differenceInCalendarDays } from 'date-fns';
import { NzMessageService } from 'ng-zorro-antd/message';
import { ComponentCanDeactivate } from 'src/app/shared/interfaces/component-can-deactivate';
import { HttpService } from 'src/app/shared/services/http.service';
import * as moment from 'moment';

@Component({
  selector: 'app-add-edit-scheme',
  templateUrl: './add-edit-scheme.component.html',
  styleUrls: ['./add-edit-scheme.component.css']
})
export class AddEditSchemeComponent implements OnInit, ComponentCanDeactivate {
  disabledDate = (current: Date): boolean =>
    // Can not select days before today and today
    differenceInCalendarDays(current, new Date()) < 0;
  customRanges = {
    Today: [new Date(), new Date()],
    'Last 7 days': [new Date().setDate(new Date().getDate() - 7), new Date()],
    'This Month': [new Date(new Date().getFullYear(), new Date().getMonth(), 1), new Date()],
    'Last Month': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 1), new Date(new Date().getFullYear(), new Date().getMonth(), -1, 30, 31)],
    'Last 3 Months': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 3), new Date(new Date().getFullYear(), new Date().getMonth(), -1, 30, 31)],
    'Last 6 Months': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 6), new Date(new Date().getFullYear(), new Date().getMonth(), -1, 30, 31)],
    'This Year': [new Date(new Date().getFullYear(), 0, 1), new Date()],
    // 'Last Year': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 12), new Date(new Date().getFullYear(), new Date().getMonth(), 1)],
    'Last Year': [new Date(new Date().getFullYear() - 1, 0, 1), new Date(new Date().getFullYear() - 1, 11, 31)],
    // d.setMonth(d.getMonth() - 3);
  };
  schemeDetailsList:any = []
  schemeForm: FormGroup
  isDirty =false;
  page: any = 1
  globalPageSize: any = 30;
  total_count: any
  constructor(private fb: FormBuilder, private http: HttpService, private message: NzMessageService,
    private route: Router, private acRoute: ActivatedRoute) { }

  isEditMode: boolean = false;
  canDeactivate(): boolean{
    return !this.isDirty
  };
  ngOnInit(): void {
    this.getLendersList();
    this.schemeForm = this.fb.group({
      scheme_name: [null, [Validators.required]],
      scheme_code: [null, [Validators.required]],
      activate_date: [null, [Validators.required]],
      deactivate_date: [null, [Validators.required]],
    })
    this.acRoute.queryParams.subscribe((res: any) => {
      if (res?.id) {
        this.editId = res.id;
        this.isEditMode = true;
      } else this.isEditMode = false;
    });
    this.setValuesForEdit();
  }



  isOkLoading: boolean;
  handleOkSubmit() {
    this.isOkLoading = true;
    this.isDirty = false;
    let lenderAssigned: any[] = [];
    for (let i in this.lenderCheckbox) {
      if (this.lenderCheckbox[i] === true) {
        lenderAssigned.push(parseInt(i));
      }
    }


    let formData = new FormData();
    formData.append('loan_scheme_name', this.schemeForm.get('scheme_name').value);
    formData.append('activate_date', moment(this.schemeForm.get('activate_date').value).format("YYYY-MM-DD"));
    formData.append('deactivate_date', moment(this.schemeForm.get('deactivate_date').value).format("YYYY-MM-DD"));
    formData.append('lenders_assigned', JSON.stringify(lenderAssigned));

    this.http.addEditNewScheme(formData).subscribe(res => {
       this.isOkLoading = false;
      if (res?.success) {
        this.message.success(res?.message);
        this.route.navigate(['/masters/scheme'])
      } else {
        this.message.error(res?.message);
      }
    }, err=> this.isOkLoading = false);
  }

  cardLoader: boolean = false;

  lendersList: any[] = [];
  lenderCheckbox: any = {};
  getLendersList() {
    this.http.getChildLendersList(null).subscribe(res => {
      if (res?.success) {
        this.lendersList = res?.data?.results;
        this.lendersList.forEach(elem => { this.lenderCheckbox[elem.id] = false });
      } else {
        this.message.error(res?.message);
      }
    })
  }

  editId:any;
  setValuesForEdit() {
    if (!this.isEditMode) {
      return;
    }
   
    this.http.getSpecificScheme(this.editId).subscribe(res => {
      if (res?.success) {
        const data = res?.data;
        this.schemeDetailsList = res?.data?.loan_schemes;               
        this.schemeForm.get('scheme_code').setValue(data?.loan_scheme_code);
        this.schemeForm.get('scheme_name').setValue(data?.scheme_name);
        this.schemeForm.get('activate_date').setValue(data?.activate_date);
        this.schemeForm.get('deactivate_date').setValue(data?.deactivate_date);
        data?.lenders_assigned.forEach(lender=>{
          this.lenderCheckbox[lender.lender_id]=true;
        })
      } else {
        this.message.error(res?.message);
      }
    });
  }

  isSchemeDetailsModalOpen:boolean=false;
  isEditSchemeModal:boolean=false;
  openSchemeDetailsModal(isEditModal, id?){
    this.isEditSchemeModal=isEditModal;
    this.isSchemeDetailsModalOpen=true;
  }
  closeSchemeDetailsModal(isOpen){
    this.isSchemeDetailsModalOpen=isOpen;
  }

  isDeleteModalOpen:boolean=false;
  openDeleteModal(){
    this.isDeleteModalOpen=true;
  }
  onDelete(){

  }
  getSchemeDetailList(){

  }
}
