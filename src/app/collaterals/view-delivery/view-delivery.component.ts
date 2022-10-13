import { Component, OnInit } from '@angular/core';
import { Data } from '@angular/router';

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
    'listLoader': false
  }
  deliveryDataList: any[] = [
    { id: 1, first_name: 'Tanishq', address: 'Shop No.3/3A, 36, Turner Rd, Bandra West, Mumbai, Maharashtra 400050', collaterals: '3', loanId: 'L - 0001', sr_no: '4234234', pickupTime: '10:00 - 11:00 AM', status: 'Delivered' },
    { id: 2, first_name: 'P&G', address: 'Shop No.3/3A, 36, Turner Rd, Bandra West, Mumbai, Maharashtra 400050', collaterals: '7', loanId: 'L - 0002', sr_no: '4234234', pickupTime: '10:00 - 11:00 AM', status: 'Delivered' },
    { id: 3, first_name: 'Kalyan', address: 'Shop No.3/3A, 36, Turner Rd, Bandra West, Mumbai, Maharashtra 400050', collaterals: '4', loanId: 'L - 0006', sr_no: '4234234', pickupTime: '10:00 - 11:00 AM', status: 'Pending' }

  ]
  total_count: any = 1
  globalPageSize: any = '30'
  page: any = 1
  lat = 51.678418;
  lng = 7.809007;
  // Checked:
  checked: boolean = false;
  indeterminate: boolean = false;
  listOfCurrentPageData: readonly Data[] = [];
  setOfCheckedId = new Set<number>();
  agent:any = {
                      url: "assets/images/icons/icons8-delivery-victoruler-flat-96-removebg-preview.png",
                      scaledSize: {
                        width: '20px',
                        height: '20px'
                      }
                    }
    
  constructor() { }

  ngOnInit(): void {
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