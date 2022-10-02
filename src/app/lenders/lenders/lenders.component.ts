import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators, FormBuilder } from '@angular/forms';
import { differenceInCalendarDays } from 'date-fns';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-lenders',
  templateUrl: './lenders.component.html',
  styleUrls: ['./lenders.component.css']
})
export class LendersComponent implements OnInit {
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
  constructor(private globalService :GlobalServicesService,private formBuilder: FormBuilder,private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }
  // modal
  isDeleteModalOpen: boolean = false;  
  isModalOpen: boolean = false;
  isUpdateLineModalOpen: boolean = false; 
  isUpdateAmountModalOpen: boolean = false;
  isOkLoading: boolean = false; 
  switchValue: boolean = false;

  // loader
  api_call_loader = {
    'listLoader': false,
    'button': false
  }

  //  Table attributes
  page: any = 1;
  globalPageSize: any = '30'; 
  total_count: any
  searchValue: any
  lendersList: any = [];
  updateLineForm : FormGroup;
  //search
  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.getLendersList();
    this.updateLineForm = this.formBuilder.group({
      'updateLineDate' : [null,Validators.required],
      'updateLineNewAmount': [null,[Validators.required, Validators.pattern("^[0-9]*$")]],
      'updateLineRemarks' : [null,Validators.required]
    },
    );
  }

   

  getLendersList(tableFilter?) {
    this.api_call_loader['listLoader'] = true;
    let data = {}
    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;
      data['page'] = this.page 
      data['limit'] = this.globalPageSize
    }
    else {
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    }
    if (this.searchValue) {
      data['page'] = 1
      data['keyword'] = this.searchValue;
    }

    if (this.dateFilterValues && (this.dateFilterValues[0])) {
      let start_date = this.formatDate(this.dateFilterValues[0]);
      let end_date = this.formatDate(this.dateFilterValues[1]);
      data['page'] = 1
      data['start_date'] = start_date;
      data['end_date'] = end_date;
    }

    if (this.filterByValue) {
      data['page'] = 1
      data['status'] = this.filterByValue;
    }

    this.http.getChildLendersList(data).subscribe((res: any) => {
      if (res?.success) {
        this.lendersList = res?.data?.results
        this.total_count = res?.data?.total_count
        this.api_call_loader['listLoader'] = false
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false
      }
    })
  }

  // reset all filters
  resetFilters() {
    this.searchValue = null;
    this.dateFilterValues = null;
    this.filterByValue = null;
    this.getLendersList();
  }

  //delete modal
  branchId: number;
  branch_code: string;
  openDeleteModal(id: number, branch_code: string) {
    this.branchId = id;
    this.isDeleteModalOpen = true;
    this.branch_code = branch_code;
  }
  closeDeleteModal(id: number) {
    this.branchId = null;
    this.isDeleteModalOpen = false;
  } 

  // delete 
  onDelete() {
    this.isOkLoading = true;
    this.http.deleteBranch(this.branchId).subscribe((res: any) => {
      if (res?.success) {
        this.isOkLoading = false;
        this.isDeleteModalOpen = false;
        this.branchId = null;
        this.message.success(res?.message);
        this.getLendersList();
      } else {
        this.message.error(res?.message);
        this.isOkLoading = false;
      }
    })
  }

  //status toggle
  openAcDcModal(id: number) {
    this.branchId = id;
    this.isModalOpen = true;
  }
  closeAcDcModal() {
    this.branchId = null;
    this.isModalOpen = false;
  }
  onMakeActiveInactive() {
    this.http.makeBranchActiveInactive(this.branchId).subscribe(res => {
      if (res?.success) {
        this.isModalOpen = false;
        this.branchId = null;
        this.message.success(res?.message);
        this.getLendersList();
      } else {
        this.message.error(res?.message);
      }

    })
  }

  // open line model
   rupeesValue='';
   value ='';

  @ViewChild('inputElement', { static: false }) inputElement?: ElementRef;
  onChange(value: string): void {
    console.log(value);
    if(value.length<1 || value.length==3){
      this.rupeesValue='';
    }
    this.updateValue(value);
  }
  onBlur(): void {
    if (this.value.charAt(this.value.length - 1) === '.' || this.value === '-') {
      this.updateValue(this.value.slice(0, -1));
    }
  }
  updateValue(value: string): void {
    const reg = /^-?(0|[1-9][0-9]*)(\.[0-9]*)?$/;
    if ((!isNaN(+value) && reg.test(value)) || value === '' || value === '-') {
      this.value = value;
    }
    this.inputElement!.nativeElement.value = this.value;
    // this.numDifferentiation(this.value);
    this.rupeesValue= this.globalService.amountFromatterFinction(this.value);
    
  }
  //  numDifferentiation (val) {
  //   if (val >= 10000000) {
  //     this.rupeesValue = (val / 10000000).toFixed(2) + ' Cr';
  //   } else if (val >= 100000) {
  //     this.rupeesValue = (val / 100000).toFixed(2) + ' Lac';
  //   }
  //   else if(val >= 1000){
  //     this.rupeesValue = (val/1000).toFixed(2) + ' K';
  //   }   
  //   this.rupeesValue=val;
  // }

  LineData : any;
  totalLineValue : number;
  LenderLineId;
  openLineModel(id ){
    this.LenderLineId=id;
    this.http.getLenderLine(id).subscribe((res)=>{
       this.LineData = res?.data?.line;
       let total : number=0;
       for(let element of this.LineData){
           total=total+element.amount;
       }
      //  console.log(this.totalLineValue);
      console.log(total);
      this.totalLineValue=total;
       this.isUpdateLineModalOpen=true;
    })
    // this.isUpdateLineModalOpen=true;
    console.log(id);
  }
  
  onUpdateLineModal(){
    this.api_call_loader['button']=true;
    let formData = new FormData();
    console.log(this.formatDate(this.updateLineForm.get('updateLineDate').value));
    formData.append('lender_id','12');
    formData.append('amount', this.updateLineForm.get('updateLineNewAmount').value);
    formData.append('commitment_date',this.formatDate(this.updateLineForm.get('updateLineDate').value));
    formData.append('remarks',this.updateLineForm.get('updateLineRemarks').value);
    console.log(formData);
     this.http.updateLenderLine(formData).subscribe((res)=>{
        if(res?.success){
        this.message.success(res?.message);
        this.api_call_loader['button']=false;

      }
        else{
          this.message.error(res?.message);
          this.api_call_loader['button']=false;
        }
    },)
  }
  //date filter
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

  //filter by
  filterByValue: any;

}
