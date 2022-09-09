import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-lms-calculation',
  templateUrl: './lms-calculation.component.html',
  styleUrls: ['./lms-calculation.component.css']
})
export class LmsCalculationComponent implements OnInit {

  constructor() { }
  status:string='pending';
  ngOnInit(): void {
  }

}
