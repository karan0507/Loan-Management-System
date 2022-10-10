import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { differenceInCalendarDays } from 'date-fns';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-add-edit-scheme',
  templateUrl: './add-edit-scheme.component.html',
  styleUrls: ['./add-edit-scheme.component.css']
})
export class AddEditSchemeComponent implements OnInit {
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
    // 'Last Year': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 12), new Date(new Date().getFullYear(), new Date().getMonth(), 1)],
    'Last Year': [new Date(new Date().getFullYear() - 1, 0, 1), new Date(new Date().getFullYear() - 1, 11, 31)],
    // d.setMonth(d.getMonth() - 3);
  };

  schemeForm: FormGroup
  btnLoader: false;
  constructor(private fb: FormBuilder, private http: HttpService, private message: NzMessageService,
    private route: Router, private ac_route: ActivatedRoute) { }

  isEditMode: boolean = false;
  ngOnInit(): void {
    this.getLendersList();
    this.schemeForm = this.fb.group({
      scheme_name: [null, [Validators.required]],
      activate_date: [null, [Validators.required]],
      deactivate_date: [null, [Validators.required]],
      status: [null, [Validators.required]],
      schemeDetails: this.fb.array([this.createScheme()], Validators.required)

    })

  }

  createScheme(): FormGroup {

    return this.fb.group({
      min_values: [null, [Validators.required]],
      max_values: [null, [Validators.required]],
      rate_of_interest: [null, [Validators.required]],
      compoundedBy: [null, [Validators.required]],
    })
  }

  addSchemeDetails() {
    this.schemeDetails.push(this.createScheme());
  }
  deleteSchemeDetails() {
    this.schemeDetails.length > 1 ? this.schemeDetails.removeAt(this.schemeDetails.length - 1) : '';
  }

  get schemeDetails(): FormArray {
    return <FormArray>this.schemeForm.get('schemeDetails');
  }

  handleOkSubmit() {
    let isLenderAssigned = false;
    let lenderAssigned: any[] = [];
    for (let i in this.lenderCheckbox) {
      if (this.lenderCheckbox[i] === true) {
        isLenderAssigned = true;
        lenderAssigned.push(parseInt(i));
      }
    }

    // this.message.success("New Scheme has been added successfully")
    // this.route.navigateByUrl('/masters/scheme')
    console.log('sheme', this.schemeForm.value)

    //  this.isOkLoading = true;
    let formData = new FormData();
    formData.append('loan_scheme_name', this.schemeForm.get('scheme_name').value);
    // formData.append('branches_assigned', JSON.stringify(branch));
    formData.append('activate_date', this.formatDate(this.schemeForm.get('activate_date').value));
    formData.append('deactivate_date', this.formatDate(this.schemeForm.get('deactivate_date').value));
    formData.append('is_active', this.schemeForm.get('status').value);
    formData.append('loan_scheme_detail', this.schemeForm.get('schemeDetails').value);

    this.http.addEditNewScheme(formData).subscribe(res => {
      //  this.isOkLoading = false;
      if (res?.success) {
        this.message.success(res?.message);
        this.route.navigate(['/masters/vaults'])
      } else {
        this.message.error(res?.message);
      }
    });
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
 
  // date Format
  dateFilterValues: any;

  formatDate(date) {
    var d = new Date(date),
      month = '' + (d.getMonth() + 1),
      day = '' + d.getDate(),
      year = d.getFullYear();

    if (month.length < 2)
      month = '0' + month;
    if (day.length < 2)
      day = '0' + day;

    return [year, month, day].join('-');
  }
}
