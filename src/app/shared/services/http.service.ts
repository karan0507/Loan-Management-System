import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HttpService {
  url = this.valueFunction()

  valueFunction(){
  var dynamic_url;
//   devadminkvix.dixitsir.com
// devapikvix.dixitsir.com

  // if (location.origin == '') {
  //       dynamic_url = 'https://api.chatiyc.com/admin/'
  // } else if(location.origin == ''){
  //       dynamic_url = 'https://iycapi.dixitsir.com/'
  // }
  return dynamic_url
  }
  constructor(private http: HttpClient) { }
}
