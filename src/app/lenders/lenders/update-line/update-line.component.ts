import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-update-line',
  templateUrl: './update-line.component.html',
  styleUrls: ['./update-line.component.css']
})
export class UpdateLineComponent implements OnInit {
  @Input() isUpdateLineModalOpen :boolean;
  constructor() { }

  ngOnInit(): void {
  }

}
