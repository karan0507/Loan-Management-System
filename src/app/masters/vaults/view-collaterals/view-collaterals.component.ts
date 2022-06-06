import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-view-collaterals',
  templateUrl: './view-collaterals.component.html',
  styleUrls: ['./view-collaterals.component.css']
})
export class ViewCollateralsComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  deleteModalOpen: boolean = false;
}
