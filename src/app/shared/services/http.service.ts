import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HttpService {
  url = this.valueFunction()

  valueFunction(){
  var dynamic_url;
  console.log(location.origin);

  if (location.origin == 'https://apifront.chatiyc.com') {
        dynamic_url = 'https://api.chatiyc.com/admin/'
  } else if(location.origin == 'http://iycfront.dixitsir.com/'){
        dynamic_url = 'https://iycapi.dixitsir.com/'
  }
  return dynamic_url
  }
  constructor(private http: HttpClient) { }
}
