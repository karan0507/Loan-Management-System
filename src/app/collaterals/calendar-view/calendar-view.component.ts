import { Component, OnInit, Input } from '@angular/core';
import { CalendarEvent, CalendarEventAction, CalendarEventTimesChangedEvent, CalendarView } from 'angular-calendar';
import { isSameMonth, isSameDay, endOfDay, startOfDay } from 'date-fns';
import { Subject } from 'rxjs';

const colors: any = {
  red: {
    primary: '#ad2121',
    secondary: '#FAE3E3'
  },
  blue: {
    primary: '#1e90ff',
    secondary: '#D1E8FF'
  },
  yellow: {
    primary: '#e3bc08',
    secondary: '#FDF1BA'
  },
  green: {
    primary: '#267874'
  }
};

@Component({
  selector: 'app-calendar-view',
  templateUrl: './calendar-view.component.html',
  styleUrls: ['./calendar-view.component.css']
})

export class CalendarViewComponent implements OnInit {

  @Input() eventsData: any = []

  CalendarView = CalendarView;
  isModalOpen: boolean = false;
  view: CalendarView = CalendarView.Month;
  viewDate: Date = new Date();
  modalData: {
    action: string;
    event: CalendarEvent;
  };
  events: CalendarEvent[];
  activeDayIsOpen: boolean = true;
  refresh: Subject<any> = new Subject();
  modal: any;
  yesterday: Date;
  constructor() { }

  ngOnInit(): void {
    console.log(this.eventsData)
    this.initializeEvents()
  }

  private initializeYesterday() {
    this.yesterday = new Date();
    this.yesterday.setDate(this.yesterday.getDate() - 1);
  }

  private initializeEvents() {
    let temp = []
    this.eventsData.forEach(element => {
      element['scheduled'] = new Date(element.date).getDate(),
        element['month'] = new Date(element.date).getMonth(),
        element['status'] = element?.delivery_status?.name == 'Cancelled' ? 'error' : (element?.delivery_status?.name == 'Checked In - At Vault' ||
          element?.delivery_status?.name == 'Trip End' || element?.delivery_status?.name == 'Completed') ? 'success' : 'warning'
    });
    console.log(this.eventsData);
  }

  testDate(date) {
    console.log(date);

  }

  eventTimesChanged({
    event,
    newStart,
    newEnd
  }: CalendarEventTimesChangedEvent): void {
    this.events = this.events.map(iEvent => {
      if (iEvent === event) {
        return {
          ...event,
          start: newStart,
          end: newEnd
        };
      }
      console.log(iEvent, 'In Times');

      return iEvent;
    });
    this.handleEvent('Dropped or resized', event);
  }

  testClickEvent(event?) {
    console.log('In click', event);
    this.isModalOpen = true;
  }
  handleEvent(action: string, event: CalendarEvent): void {
    console.log('In click', event);

    this.isModalOpen = true;
    // this.modalData = { event, action };
    // this.modal.open(this.modalContent, { size: 'lg' });
  }
  // modalContent(modalContent: any, arg1: { size: string; }) {
  //   throw new Error('Method not implemented.');
  // }

  handleCancel() {
    this.isModalOpen = false;
  }

  dayClicked({ date, events }: { date: Date; events: CalendarEvent[] }): void {
    console.log('called', events);

    if (isSameMonth(date, this.viewDate)) {
      this.viewDate = date;
      if (
        (isSameDay(this.viewDate, date) && this.activeDayIsOpen === true) ||
        events.length === 0
      ) {
        this.activeDayIsOpen = false;
      } else {
        this.activeDayIsOpen = true;
      }
    }
  }

  closeOpenMonthViewDay() {
    this.activeDayIsOpen = false;
  }

  listDataMap = {
    eight: [
      { type: 'warning', content: 'This is warning event.' },
      { type: 'success', content: 'This is usual event.' }
    ],
    ten: [
      { type: 'warning', content: 'This is warning event.' },
      { type: 'success', content: 'This is usual event.' },
      { type: 'error', content: 'This is error event.' }
    ],
    eleven: [
      { type: 'warning', content: 'This is warning event' },
      { type: 'success', content: 'This is very long usual event........' },
      { type: 'error', content: 'This is error event 1.' },
      { type: 'error', content: 'This is error event 2.' },
      { type: 'error', content: 'This is error event 3.' },
      { type: 'error', content: 'This is error event 4.' }
    ]
  };
  // Zorro Calendar
  getMonthData(date: Date): number | null {
    if (date.getMonth() === 8) {
      return 1394;
    }
    return null;
  }
}
