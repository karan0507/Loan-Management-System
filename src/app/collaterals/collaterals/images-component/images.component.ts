import { Component, Input, OnInit, Output, EventEmitter ,Injectable} from '@angular/core';

@Component({
  selector: 'app-images',
  templateUrl: './images.component.html',
  styleUrls: ['./images.component.css']
})
export class ImagesComponent implements OnInit {
  @Input() isVisibleImages: any;
  @Input() imageArray : any;
  @Input() blockImage : any;
  @Output() closeModal = new EventEmitter<any>();
  imageArray2:any;

   

  constructor() {
    console.log("hello");
   }
  ngOnInit(){
    
    this.expandedImage='';
    this.status=false;
    console.log(this.imageArray);
  }

  

 
  handleCancel(){
    
      let data= {
        modal: false,
      }
      this.closeModal.emit(data);
      this.expandedImage="";
      this.blockImage="";    
  }
  
  handleOk(){
    
  }
  status : boolean=false;
  expandedImage : string="";
  onChangeImage(s){
   this.expandedImage = s;
   this.blockImage="";
  }
  getimage(){
    if(this.expandedImage==''){
    this.expandedImage=this.blockImage;}
    return this.expandedImage;
  }
  zoomImage(){
      this.status=true;

  }
}
