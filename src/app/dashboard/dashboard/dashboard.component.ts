import { Component, OnInit } from '@angular/core';
import { ThemeConstantService } from 'src/app/shared/services/theme-constant.service';
import { differenceInCalendarDays } from 'date-fns/esm';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  themeColors = this.colorConfig.get().colors;
  gray = this.themeColors.limeLight;
  dummyData: number[] = [1];
  dummyDataLabels: string[] = ['No Data To Show'];
  dummyDataColors: Array<any> = [{
      backgroundColor: [this.gray],
      pointBackgroundColor: [this.gray]
  }];
  customersChartType = 'doughnut';
  disabledDate = (current: Date): boolean =>
  // Can not select days before today and today
  differenceInCalendarDays(current, new Date()) > 0;
customRanges = {
  Today: [new Date(), new Date()],
  'Last 7 days': [new Date().setDate(new Date().getDate() - 7), new Date()],
  'This Month': [new Date(new Date().getFullYear(), new Date().getMonth(), 1), new Date()],
  'Last Month': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 1), new Date(new Date().getFullYear(), new Date().getMonth(), -1, 30, 31)],
  'Last 3 Months': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 3), new Date(new Date().getFullYear(), new Date().getMonth(), -1, 30, 31)],
  'Last 6 Months': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 6), new Date(new Date().getFullYear(), new Date().getMonth(), -1, 30, 31)],
  'This Year': [new Date(new Date().getFullYear(), 0, 1), new Date()],
  // 'Last Year': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 12), new Date(new Date().getFullYear(), new Date().getMonth(), 1)],
  'Last Year': [new Date(new Date().getFullYear() - 1, 0, 1), new Date(new Date().getFullYear() - 1, 11, 31)],
  // d.setMonth(d.getMonth() - 3);
};

stackedAreaChartData: Array<any> = [
  { data: [282131, 211455,325686, 483121, 401221, 572675, 956520, 574328, 48778, 47870, 55790, 80896, 589895], label: '' }
];

currentstackedAreaChartLabelsIdx = 2;
stackedAreaChartLabels: Array<any> = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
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
  constructor(public colorConfig : ThemeConstantService) { }

  ngOnInit(): void {
  
  }

}
