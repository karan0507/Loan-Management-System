import { Component, OnInit } from '@angular/core';
import { ThemeConstantService } from 'src/app/shared/services/theme-constant.service';

@Component({
  selector: 'app-view-distributor',
  templateUrl: './view-distributor.component.html',
  styleUrls: ['./view-distributor.component.css']
})
export class ViewDistributorComponent implements OnInit {
   //Stacked Area Chart
   themeColors = this.colorConfig.get().colors;

   stackedAreaChartData: Array<any> = [
    { data: [28, 48, 40, 55, 86, 55, 90,28, 48, 40, 55, 86, 55], label:''}
];
currentstackedAreaChartLabelsIdx = 2;
stackedAreaChartLabels:Array<any> = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul","Aug","Sep","Oct","Nov","Dec"];
stackedAreaChartOptions: any = {
    responsive: true,
    hover: {
        mode: 'nearest',
        intersect: true
    },
    elements: {
        line: {
            tension: 0.5
        },
        point: { 
            radius: 0 
        }
    },
    scales: {
        xAxes: [{ 
            gridLines: [{
                display: false,
            }],
            ticks: {
                fontColor: this.themeColors.grayLight,
                display: true,
                beginAtZero: true,
                fontSize: 13,
                padding: 10
            }
        }],
        yAxes: [{
            gridLines: {
                drawBorder: false,
                drawTicks: false,
                borderDash: [3, 4],
                zeroLineWidth: 1,
                zeroLineBorderDash: [3, 4],
                scaleLabel: {
                    display: false,
                    labelString: 'Value'
                }    
            },
            ticks: {
                max: 100,                            
                stepSize: 20,
                display: true,
                beginAtZero: true,
                fontColor: this.themeColors.grayLight,
                fontSize: 13,
                padding: 10
            }
        }],
    }
};
stackedAreaChartColors: Array<any> = [
    { 
        backgroundColor: this.themeColors.blueLight,
        borderColor: this.themeColors.blue,
        pointBackgroundColor: this.themeColors.blue,
        pointBorderColor: this.themeColors.white,
        pointHoverBackgroundColor: this.themeColors.blueLight,
        pointHoverBorderColor: this.themeColors.blueLight
    }
];
stackedAreaChartLegend = false;
stackedAreaChartType = 'line';



  viewDistTabs = [
    {id:1,name:'Dashboard'},
    {id:2,name:'Firm Details' },
    {id:3,name:'Authorized Users' },
    {id:4,name:'Customers' },
    {id:5,name:'Loans' },
    {id:6,name:'Collaterals' },
    {id:7,name:'Bar Codes' },
    {id:8,name:'Payout' }]


dashboardCardData: any = [
  {name:'Total Outstanding Amount',value:50000 },
  {name:'Total Disbursed Amount',value:82000 },
  {name:'Total Active Customers',value:921 },
  {name:'Total Active Loans',value:872 }
]

recenTransactionData:any = [
  {  date_time:'2022-06-03 11:00am',cust_name:'Rohit Ghosh',payment_type:'Cheque',amount:'₹ 22,820'},
  {  date_time:'2022-06-03 11:00am',cust_name:'Rohit Ghosh',payment_type:'Cheque',amount:'₹ 22,820'},
  {  date_time:'2022-06-03 11:00am',cust_name:'Rohit Ghosh',payment_type:'Cheque',amount:'₹ 22,820'},
  {  date_time:'2022-06-03 11:00am',cust_name:'Rohit Ghosh',payment_type:'Cheque',amount:'₹ 22,820'},
  {  date_time:'2022-06-03 11:00am',cust_name:'Rohit Ghosh',payment_type:'Cheque',amount:'₹ 22,820'}
]

paymentOpt: any = 'today'

  constructor(private colorConfig : ThemeConstantService) { }

  ngOnInit(): void {
  }

}
