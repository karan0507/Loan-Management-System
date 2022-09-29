import { Component, Input, OnInit } from '@angular/core';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-amount-received',
  templateUrl: './amount-received.component.html',
  styleUrls: ['./amount-received.component.css']
})
export class AmountReceivedComponent implements OnInit {

  @Input() isUpdateAmountModalOpen:boolean;
  constructor(private http:HttpService) { }

  ngOnInit(): void {
  }

  getAmountList(){
    // this.http.getAmountList(){

    // }
  }
}
