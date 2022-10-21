import { GlobalServicesService } from './../../shared/services/global-services.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { Component, OnInit } from '@angular/core';
import { Data, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-view-delivery',
  templateUrl: './view-delivery.component.html',
  styleUrls: ['./view-delivery.component.css']
})
export class ViewDeliveryComponent implements OnInit {
  deliveryStatus: any[] = [{ status: 'Out for Delivery', time: '05-06-2022    10:00 AM' },
  { status: 'Reached Tanishq', time: '05-06-2022    10:00 AM' }, { status: 'Picked up Collaterals', time: '05-06-2022    10:00 AM' }, { status: 'Reaching Candere', time: '' }
  ]
  api_call_loader = {
    'listLoader': false,
    'cardLoader': false
  }
  deliveryDataList: any[] = [
    { id: 1, first_name: 'Tanishq', address: 'Shop No.3/3A, 36, Turner Rd, Bandra West, Mumbai, Maharashtra 400050', collaterals: '3', loanId: 'L - 0001', sr_no: '4234234', pickupTime: '10:00 - 11:00 AM', status: 'Delivered' },
    { id: 2, first_name: 'P&G', address: 'Shop No.3/3A, 36, Turner Rd, Bandra West, Mumbai, Maharashtra 400050', collaterals: '7', loanId: 'L - 0002', sr_no: '4234234', pickupTime: '10:00 - 11:00 AM', status: 'Delivered' },
    { id: 3, first_name: 'Kalyan', address: 'Shop No.3/3A, 36, Turner Rd, Bandra West, Mumbai, Maharashtra 400050', collaterals: '4', loanId: 'L - 0006', sr_no: '4234234', pickupTime: '10:00 - 11:00 AM', status: 'Pending' }

  ]
  total_count: any = 1
  globalPageSize: any = '30'
  page: any = 1;
  lat = 19.12789035227457;
  lng = 72.83579485396895;
  // Checked:
  checked: boolean = false;
  indeterminate: boolean = false;
  listOfCurrentPageData: readonly Data[] = [];
  setOfCheckedId = new Set<number>();
  agent: any = {
    url: "assets/images/icons/icons8-delivery-victoruler-flat-96-removebg-preview.png",
    scaledSize: {
      width: '20px',
      height: '20px'
    }
  }

  currDeliveryId: any;
  currDeliveryData: any;
  statusList : any = [];
  currStatus : any
  constructor(private http: HttpService, private message: NzMessageService, private acroute: ActivatedRoute, public global:GlobalServicesService) { }

  ngOnInit(): void {
    this.acroute.queryParams.subscribe((params: any) => {
      if (params['id']) {
        this.currDeliveryId = params['id'];
        this.getDeliveryDetails()
      }
    })
  }

  getDeliveryDetails() {
    this.api_call_loader['cardLoader'] = true
    this.http.getDeliveryDetails(this.currDeliveryId).subscribe((res: any) => {
      if (res?.success) {
        this.currDeliveryData = res.data
        this.api_call_loader['cardLoader'] = false
      } else {
        this.api_call_loader['cardLoader'] = false
      }
    })
  }

  getStatusData(tableData?) {

  }


  // Table Dropdowns functions
  expandSet = new Set<number>();
  onExpandChange(id: number, checked: boolean, index?): void {
    console.log(this.deliveryDataList[index]);
    // this.deliveryDataList[index]['loanDetails'] = [1, 2, 3, 4, 5]
    console.log(this.deliveryDataList[index]);
    if (checked) {
      this.expandSet.add(id);
      // this.getIdWiseData(this._currentId = id, index);
    } else {
      this.expandSet.delete(id);
    }
  }

  updateCheckedSet(id: number, checked: boolean): void {
    if (checked) {
      this.setOfCheckedId.add(id);
    } else {
      this.setOfCheckedId.delete(id);
    }
  }

  onCurrentPageDataChange(listOfCurrentPageData: Data[]): void {
    this.listOfCurrentPageData = listOfCurrentPageData;
    this.refreshCheckedStatus();
  }

  onItemChecked(id: number, checked: boolean): void {
    this.updateCheckedSet(id, checked);
    this.refreshCheckedStatus();
  }

  onAllChecked(checked: boolean): void {
    this.listOfCurrentPageData
      .filter(({ disabled }) => !disabled)
      .forEach(({ id }) => this.updateCheckedSet(id, checked));
    this.refreshCheckedStatus();
  }

  refreshCheckedStatus(): void {
    const listOfEnabledData = this.listOfCurrentPageData.filter(({ disabled }) => !disabled);
    this.checked = listOfEnabledData.every(({ id }) => this.setOfCheckedId.has(id));
    this.indeterminate = listOfEnabledData.some(({ id }) => this.setOfCheckedId.has(id)) && !this.checked;
  }

  getStatusList(){
    let data = { status: 'for_delivery' }
    this.http.getStatusForActions(data).subscribe((res:any)=>{
      this.statusList = res?.data;
    })
  }
  
  updateStatusDelivery(){
    if(!this.currStatus){
      return 
    }
    this.http.updateDeliveryStatus(this.currDeliveryId).subscribe((res:any)=>{
      if(res?.success){
        this.message.success(res?.message);
        this.getDeliveryDetails()
      }else{
        this.message.error(res?.message)
      }
    })
  }

}









// let temp = res?.data[i_mian]['dataset'][j_main]
//                 temp['icon'] = {
//                   url: '../../../assets/images/heatMap.svg',
//                   scaledSize: {
//                     width: res?.data[i_mian]['dataset'][j_main]?.our_performance,
//                     height: res?.data[i_mian]['dataset'][j_main]?.our_performance
//                   }
//                 }
//                 this.heatMapsDataSet[0].data.push(temp)