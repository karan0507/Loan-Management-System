import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-collaterals',
  templateUrl: './collaterals.component.html',
  styleUrls: ['./collaterals.component.css']
})
export class CollateralsComponent implements OnInit {

  constructor(private http: HttpService, private message: NzMessageService) { }
  api_call_loader = {
    'listLoader': false,
    'button': false
  }
  //  Table attributes
  page: any
  globalPageSize: any;
  total_count: any ;
  searchValue: any
  collatralsList: any = [
    {id:1,name:'Rohit', firm_name:'PGNP',uid:'0231',no_of_peices:'9',gross_weight:'10',net_weight:'11',purity:'100',loan_rate:'209230',asset_value:'8,32,100',computed_value:'32122',current_value:'643311', pure_gold:'10',sr_no:'02122',gold_price:'52121',collateral_status:'Active', vault:'Vault 1'},
    {id:2,name:'Vian', firm_name:'PGNP',uid:'0631',no_of_peices:'4',gross_weight:'10',net_weight:'11',purity:'100',loan_rate:'209230',asset_value:'8,32,100',computed_value:'32122',current_value:'643311', pure_gold:'10',sr_no:'02123',gold_price:'56121',collateral_status:'Active', vault:'Vault 2'},
    {id:3,name:'Rihan', firm_name:'PGNP',uid:'0233',no_of_peices:'6',gross_weight:'10',net_weight:'11',purity:'100',loan_rate:'209230',asset_value:'8,32,100',computed_value:'32122',current_value:'643311', pure_gold:'10',sr_no:'02124',gold_price:'42121',collateral_status:'Active', vault:'Vault 5'},
    {id:4,name:'Gohan', firm_name:'PGNP',uid:'0731',no_of_peices:'2',gross_weight:'10',net_weight:'11',purity:'100',loan_rate:'209230',asset_value:'8,32,100',computed_value:'32122',current_value:'643311', pure_gold:'10',sr_no:'02125',gold_price:'55121',collateral_status:'Active', vault:'Vault 6'},
    {id:5,name:'Vansh', firm_name:'PGNP',uid:'0831',no_of_peices:'7',gross_weight:'10',net_weight:'11',purity:'100',loan_rate:'209230',asset_value:'8,32,100',computed_value:'32122',current_value:'643311', pure_gold:'10',sr_no:'02126',gold_price:'52121',collateral_status:'Active', vault:'Vault 3'}
  ];


  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.getCollatralsList()
  } 

  getCollatralsList(tableFilter?) {
    this.api_call_loader['listLoader'] = true
    let data = {}
    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    } else {
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    }
    if (this.searchValue) {
      data['page'] = 1
      data['search'] = this.searchValue
    }
    this.api_call_loader['listLoader'] = false
    this.http.getCollateralsList(data).subscribe((res: any) => {
      if (res?.success) {
        console.log(res?.data.results);
        this.total_count = res?.data.total_count;
        this.collatralsList = res?.data.results;
        this.api_call_loader['listLoader'] = false
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false
      }
    })
  }

  resetFilters() {
    this.searchValue = null;
    this.page = 1;
  }
  

  public noWhitespaceValidator(control: FormControl) {
    const isWhitespace = (control.value || '').trim().length === 0;
    const isValid = !isWhitespace;
    return isValid ? null : { 'whitespace': true };
  }
  

  //modal
  isVisible = false;
  showModal(): void {
    this.isVisible = true;
  }

  handleOk(): void {
    this.isVisible = false;
  }

  handleCancel(): void {
    this.isVisible = false;
  }
}
