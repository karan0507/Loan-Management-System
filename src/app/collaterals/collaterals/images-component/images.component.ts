import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-images',
  templateUrl: './images.component.html',
  styleUrls: ['./images.component.css']
})
export class ImagesComponent implements OnInit {
  @Input() isVisibleImages: any;
  @Input() imageArray : any;
  @Output() closeModal = new EventEmitter<any>();

  constructor() { }

  ngOnInit(): void {
    this.expandedImage=null;
    this.status=false;
  }
  handleCancel(){
    
      let data= {
        modal: false,
      }
      this.closeModal.emit(data);
     this.expandedImage=null;    
  }
  
  handleOk(){
   
  }
  status : boolean=false;
  expandedImage : any;
  onChangeImage(s){
   this.expandedImage = s;
   this.status=true;
  }
}
