import { Component, OnInit } from '@angular/core';
import { FormControl} from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-branches',
  templateUrl: './branches.component.html',
  styleUrls: ['./branches.component.css']
})
export class BranchesComponent implements OnInit {

  constructor(private http: HttpService, private message: NzMessageService) { }
  api_call_loader = {
    'listLoader': false,
    'button': false
  }
  //  Table attributes
  page: any=1;
  globalPageSize: any='30';
  total_count: any
  searchValue: any
  branchList: any = [];


  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.getBranchList()
  }

  getBranchList(tableFilter?) {
    this.api_call_loader['listLoader'] = true;
    let data = {}
    if (tableFilter) {
      console.log('tablefilter in')
      this.page = tableFilter?.page
      this.globalPageSize = tableFilter?.globalPageSize
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    } 
    else {
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    }
    if (this.searchValue) {
      data['page'] = 1
      data['keyword'] = this.searchValue
    }
    console.log(data)
    this.http.getBranchList(data).subscribe((res: any) => {
      if (res?.success) {
        this.branchList = res?.data?.results
        this.total_count = res?.data?.total_count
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

  addBranchModel:boolean;
  deleteModalOpen: boolean = false;
}
