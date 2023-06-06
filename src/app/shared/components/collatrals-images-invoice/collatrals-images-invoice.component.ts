import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-collatrals-images-invoice',
  templateUrl: './collatrals-images-invoice.component.html',
  styleUrls: ['./collatrals-images-invoice.component.css']
})
export class CollatralsImagesInvoiceComponent implements OnInit {

  constructor(private http: HttpService, private message: NzMessageService, private sanitize: DomSanitizer) { }
  @Input()
  isVisibleImages
  @Input()
  collateralsId
  @Input()
  insideModal
  @Input()
  title
  @Input()
  imageArray
  @Input()
  blockImage
  @Output()
  closeModal = new EventEmitter<any>()
  index = 0;
  ngOnInit(): void {
    console.log(this.imageArray);
    for (let index = 0; index < this.imageArray.length; index++) {
    if(this.imageArray[index]['collateral_rekognition']){
      if (this.imageArray[index]['collateral_rekognition']?.length > 0) {
        let data = this.imageArray[index]['collateral_rekognition'].replace(/'/g, '"');
        this.imageArray[index]['collateral_rekognition'] = JSON.parse(data)
      }else{
        let data = '';
        // this.imageArray[index]['collateral_rekognition'] = JSON.parse(data)
      }
    }
    }

  }



  expandedImage: string = "";




  onChangeImage(s) {
    this.expandedImage = s;
    this.blockImage = "";
  }
  handleCancel() {
    this.insideModal = null;
    this.isVisibleImages = false;
    this.imageArray = [];
    this.blockImage = "";
    this.expandedImage = "";
    // this.isVisibleInvoice=false;

    this.closeModal.emit();
  }

  carouselChange(index: number) {
    this.index = index;
  }


  openFile(item?) {
    window.open(item)
  }


}
