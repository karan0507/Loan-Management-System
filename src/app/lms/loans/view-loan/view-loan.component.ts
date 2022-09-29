import { Component, OnInit } from '@angular/core';
import { ThemeConstantService } from 'src/app/shared/services/theme-constant.service';

@Component({
  selector: 'app-view-loan',
  templateUrl: './view-loan.component.html',
  styleUrls: ['./view-loan.component.css']
})
export class ViewLoanComponent implements OnInit {

  //Stacked Area Chart
  themeColors = this.colorConfig.get().colors;


  // Customer Data Vars
  custSearchValue: any 
  custDateValue: any
  custFilterValue: any
  customerDataList: any = [
      {
          "name": "Vansh Mehta",
          "uid": "C-00001",
          "loans": "3",
          "total_disb_amt": "3,00,000",
          "outstanding_amt": "3,00,000",
          "regd_on": "Mar 20, 2022 6:05 PM",
          "autherization_status": "Authorized",
          "status": "Active",
      },
  ]

  // Loan Data Vars
  loanSearchValue: any
  loanDateValue: any
  loanFilterValue: any
  loanDataList: any = [
      {
          "name": "Vansh Mehta",
          "uid": "C-00001",
          "loans": "3",
          "total_disb_amt": "3,00,000",
          "outstanding_amt": "3,00,000",
          "regd_on": "Mar 20, 2022 6:05 PM",
          "tenor_month": "6",
          "autherization_status": "Authorized",
          "status": "Active",
      },
  ]



  // Collateral Data Vars
  collateralSearchValue : any
  collateralDateValue : any
  collateralFilterValue : any
  collateralDataList: any = [
      {
          "name": "Vansh Mehta",
          "uid": "C-00001",
          "no_of_pieces": "3",
          "net_weight": "3,00,000",
          "serial_no": "3,00,000",
          "colat_status": "Authorized",
          "status": "Active",
      }
  ]


  viewDistTabs = [
      { id: 1, name: 'Dashboard' },
      { id: 2, name: 'Transactions' },
      { id: 3, name: 'Collaterals' }
    ]


  dashboardCardData: any = [
      { name: 'Tenor(months)', value: "6" },
      { name: 'Interest Rate', value: "6%" },
      { name: 'Due Date', value: "5th Nov 2022" },
  ]

  // Modal Actions
  isModalOpen: boolean = false
  isDeleteUser: boolean = false
  isInActiveUser: boolean = false
  constructor(private colorConfig: ThemeConstantService) { }

  ngOnInit(): void {
  }

  handleCancel() {
      this.isDeleteUser = false;
      this.isModalOpen = false;
      this.isInActiveUser = false
  }

}
