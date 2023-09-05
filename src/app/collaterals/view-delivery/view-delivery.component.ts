import { GlobalServicesService } from './../../shared/services/global-services.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { Component, ElementRef, NgZone, OnInit, ViewChild } from '@angular/core';
import { Data } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { MapsAPILoader } from '@agm/core';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';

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
    'cardLoader': false,
    'trackLoader': false
  }
  deliveryDataList: any[] = [
    { id: 1, first_name: 'Tanishq', address: 'Shop No.3/3A, 36, Turner Rd, Bandra West, Mumbai, Maharashtra 400050', collaterals: '3', loanId: 'L - 0001', sr_no: '4234234', pickupTime: '10:00 - 11:00 AM', status: 'Delivered' },
    { id: 2, first_name: 'P&G', address: 'Shop No.3/3A, 36, Turner Rd, Bandra West, Mumbai, Maharashtra 400050', collaterals: '7', loanId: 'L - 0002', sr_no: '4234234', pickupTime: '10:00 - 11:00 AM', status: 'Delivered' },
    { id: 3, first_name: 'Kalyan', address: 'Shop No.3/3A, 36, Turner Rd, Bandra West, Mumbai, Maharashtra 400050', collaterals: '4', loanId: 'L - 0006', sr_no: '4234234', pickupTime: '10:00 - 11:00 AM', status: 'Pending' }

  ]

  trakingList: any = [{ trackingDetails: [], coordinate_details: [] }]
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

  latitude: number;
  longitude: number;
  zoom: number;
  address: string;
  private geoCoder;

  @ViewChild('search')
  public searchElementRef: ElementRef;



  currDeliveryId: any;
  currDeliveryData: any;
  statusList: any = [];
  currStatus: any
  constructor(private http: HttpService, private message: NzMessageService, private acroute: ActivatedRoute, public global: GlobalServicesService,
    private mapsAPILoader: MapsAPILoader, private ngZone: NgZone, private modal: NzModalService) { }

  ngOnInit(): void {


    let temp = window.location.pathname.split("/").pop()
    temp == 'view-pickup' ? this.isPickUp = true : this.isPickUp = false;
    this.acroute.queryParams.subscribe((params: any) => {
      if (params['id']) {
        this.currDeliveryId = params['id'];
        this.getDeliveryDetails()
        this.getTrackingDetails()
      }
    })

    // this.mapsAPILoader.load().then(() => {
    //   this.setCurrentLocation();
    //   this.geoCoder = new google.maps.Geocoder;
    //   let autocomplete = new google.maps.places.Autocomplete(this.searchElementRef.nativeElement);
    //   autocomplete.addListener("place_changed", () => {
    //     this.ngZone.run(() => {
    //       //get the place result
    //       let place: google.maps.places.PlaceResult = autocomplete.getPlace();

    //       //verify result
    //       if (place.geometry === undefined || place.geometry === null) {
    //         return;
    //       }

    //       //set latitude, longitude and zoom
    //       this.latitude = place.geometry.location.lat();
    //       this.longitude = place.geometry.location.lng();
    //       this.zoom = 12;
    //     });
    //   });
    // });

  }

  getTrackingDetails() {
    this.api_call_loader['trackLoader'] = true;
    this.http.getDeliveryTrackingDetails(this.currDeliveryId).subscribe((res: any) => {
      if (res?.success) {
        this.trakingList[0]['trackingDetails'] = res?.tracking_data
        this.trakingList[0]['coordinate_details'] = res?.coordenate_data ? res?.coordenate_data : ['']
        console.log(this.trakingList);
        this.api_call_loader['trackLoader'] = false;
      } else {
        this.api_call_loader['trackLoader'] = false;
      }
    })

  }


  private setCurrentLocation() {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        this.latitude = position.coords.latitude;
        this.longitude = position.coords.longitude;
        this.zoom = 8;
        this.getAddress(this.latitude, this.longitude);
      });
    }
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

  send_to_ids
  isPickUp : boolean;
  getStatusList() {
  
    let temp = window.location.pathname.split("/").pop()
    let data;
    if (temp == 'view-pickup') {
      this.isPickUp = true;
      data = { status: 'for_pickup' }
      this.http.getStatusForActions(data).subscribe((res: any) => {
        if (this.currDeliveryData?.delivery_status?.name == 'Completed') {
          this.statusList = [{ id: 35, name: 'Collateral Received' }]
        } else {
          let temp = res.data.filter((num) => num.id !== 35);
          this.statusList = temp;
        }

      })
    } else {
      this.isPickUp = false;
      data = { status: 'for_delivery' }
      this.http.getStatusForActions(data).subscribe((res: any) => {
        if (this.currDeliveryData?.delivery_status?.name == 'Completed') {
          this.statusList = [{ id: 36, name: 'Collateral Issued' }]
        } else {
          let temp = res.data.filter((num) => num.id !== 36);
          this.statusList = temp;
        }

      })
    }

  }


  showLogoutModalConfirm(): void {
    this.modal.confirm({
        nzTitle: 'Update Delivery Status',  /*+ this.party_name + '?'*/
        nzContent: 'Confirm to proceed',
        nzOkText: 'Confirm',
        nzOkType: 'primary',
        nzOkDanger: true,
        nzOnOk: () => this.updateStatusDelivery(),
        nzCancelText: 'Cancel',
        nzOnCancel: () => console.log('Cancel')
    });
}



  updateStatusDelivery() {
    if (!this.currStatus) {
      return
    }
    let params = new FormData();
    params.append('stakeholder_status', this.currStatus)
    this.http.updateDeliveryStatus(this.currDeliveryId, params).subscribe((res: any) => {
      if (res?.success) {
        this.message.success(res?.message);
        this.getDeliveryDetails()
      } else {
        this.message.error(res?.message)
      }
    })
  }

  getAddress(latitude, longitude) {
    this.geoCoder.geocode({ 'location': { lat: latitude, lng: longitude } }, (results, status) => {
      console.log(results);
      console.log(status);
      if (status === 'OK') {
        if (results[0]) {
          this.zoom = 12;
          this.address = results[0].formatted_address;
        } else {
          window.alert('No results found');
        }
      } else {
        window.alert('Geocoder failed due to: ' + status);
      }

    });
  }

  imageArray: any = [];
  title: any
  insideModal: any
  isVisibleImages: any
  showModalInvoice(data): void {
    this.imageArray = [];
    if (data?.length > 0) {
      data.forEach(element => {
        this.imageArray.push({ collateral_images: element, collateral_rekognition: [] })
      });
      this.title = "Package Images";
      this.insideModal = true;
      this.isVisibleImages = true;
    }
  }
}