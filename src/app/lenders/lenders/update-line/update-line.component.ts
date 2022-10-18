import { Component, EventEmitter, Input, OnInit, Output, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { NzDatePickerComponent } from 'ng-zorro-antd/date-picker';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from '../../../shared/services/http.service';

@Component({
  selector: 'app-update-line',
  templateUrl: './update-line.component.html',
  styleUrls: ['./update-line.component.css']
})
export class UpdateLineComponent implements OnInit {
  @Input() isUpdateLineModalOpen :boolean;
  @Input() LineList:any;
  @Input() api_call_loader:any;
  @Input() total : any;
  @Input() LenderLineId: any;
  @Output() closeLine = new EventEmitter<any>()
  @Output() addLine = new EventEmitter<any>();
  // @Output() closeModal= new EventEmitter<any>();
  // @Output() addAmount= new EventEmitter<any>();
  isOkLoading:boolean=false;
  updateLineForm : any;
  constructor(private formBuilder : FormBuilder,private http:HttpService, public global: GlobalServicesService, private message: NzMessageService, private fb: FormBuilder) { }

  

  ngOnInit(): void {
    this.updateLineForm = this.formBuilder.group({
      'updateLineDate' : [null,Validators.required],
      'updateLineNewAmount': [null,[Validators.required, Validators.pattern("^[0-9.]*$")]],
      'updateLineRemarks' : [null,Validators.required]
    },
    );
  }
  onUpdateLineModal(id){
  this.isOkLoading=true;
 
  let formData = new FormData();
  formData.append('lender_id',id);
  formData.append('amount', this.updateLineForm.get('updateLineNewAmount').value);
  formData.append('commitment_date',this.formatDate(this.updateLineForm.get('updateLineDate').value));
  formData.append('remarks',this.updateLineForm.get('updateLineRemarks').value);
   
  this.http.updateLenderLine(formData).subscribe((res)=>{
      if(res?.success){
      this.isOkLoading=false;
      this.addLine.emit();
      this.updateLineForm.reset();
      this.message.success(res?.message);
      this.rupeesValue="";
    }
      else{
        this.message.error(res?.message);
        this.api_call_loader['line']=false;
        this.isOkLoading=false;
        this.rupeesValue="";
      }
  }, err=> this.isOkLoading = false)
    
}
  
  handlecancel(){
    this.rupeesValue="";
    this.updateLineForm.reset();
    this.value='';
    let data ={
      modal : false
    }
   this.closeLine.emit(data);
  }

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

  
  
  rupeesValue='';
  value ='';

  @ViewChild ('inputElement', { static: false }) inputElement?: ElementRef;
  onChange(value: string): void {
    console.log(value);
    if(value==null){
      this.rupeesValue='';
    }
    else if(value.length<1 || value.length==3){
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
    this.rupeesValue=this.value;
    
    
  }

  endValue: Date | null = null;

  
  disabledEndDate = (endValue: Date) => {
    return  endValue.valueOf() > Date.now();
  };
  

}



