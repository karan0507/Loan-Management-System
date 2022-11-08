import { Component, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-collatrals-images-invoice',
  templateUrl: './collatrals-images-invoice.component.html',
  styleUrls: ['./collatrals-images-invoice.component.css']
})
export class CollatralsImagesInvoiceComponent implements OnInit {

  constructor(private http: HttpService,private message : NzMessageService,private sanitize : DomSanitizer) { }

  ngOnInit(): void {
  }

  //modal
  isVisibleImages = false;
  // isVisibleInvoice = false;
  // showModal(): void {
  //   this.isVisible = true;
  // }
  imageArray = [];
  blockImage: any;
  expandedImage: string = "";
  invoiceArray = [];
  insideModal: any;
  title: any;

  showModalInvoice(id): void {
    // this.isVisibleInvoice=true;
    this.title = "Invoice";
    this.insideModal = false;
    this.isVisibleImages = true;
    this.fetchAdminCollateralInvoice(id);
  }

  showModalPhoto(id): void {
    this.title = "Images";
    this.insideModal = true;
    this.isVisibleImages = true;
    this.fetchAdminCollateralPhotos(id);// this.isVisible = true;

  }
  onChangeImage(s) {
    this.expandedImage = s;
    this.blockImage = "";
  }
  closeModal() {
    this.insideModal = null;
    this.isVisibleImages = false;
    this.imageArray = [];
    this.blockImage = "";
    this.expandedImage = "";
    // this.isVisibleInvoice=false;
    this.invoiceArray = [];


  }
  // closeModalInvoice(data){
  //   this.isVisibleInvoice=false;
  //   this.invoiceArray=[];

  // }

  /// fetch admin photos
  fetchAdminCollateralPhotos(id) {
  
    this.http.viewCollateralPhotos(id).subscribe((res: any) => {
      if (res.success) {
        if (res?.data) {
          this.imageArray = res?.data;
          if (this.imageArray) {
            this.blockImage = this.imageArray[0];
          }
        }
      } else {
        this.imageArray = [
          "../../../../assets/images/others/Rectangle 3590.svg",
          "../../../../assets/images/others/Rectangle 3591.svg",
          "../../../../assets/images/others/Rectangle 3592.svg",
          "../../../../assets/images/others/Rectangle 3593.svg",
          "../../../../assets/images/others/Rectangle 3594.svg",
        ]
        this.blockImage = this.imageArray[0];
        this.message.error(res.message);
        // this.isVisibleImages=false;
      }
    }
    )
  }
  // fetch collateralInvoice
  fetchAdminCollateralInvoice(id) {
    this.http.viewCollateralInvoice(id).subscribe((res: any) => {
      if (res?.success) {
        if (res?.data) {
          this.invoiceArray = res?.data;
        }
      } else {
        this.invoiceArray = [
          '../../../assets/images/others/Rectangle 3501.png',
          '../../../assets/images/others/Rectangle 3502.png',

        ]
        this.message.error(res.message);
      }
    }
    )
  }


}
