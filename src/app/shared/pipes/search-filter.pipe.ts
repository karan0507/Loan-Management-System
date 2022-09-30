import { Injectable, Pipe, PipeTransform } from '@angular/core';

@Pipe({
 name: 'searchfilter'
})

@Injectable()
export class SearchFilterPipe implements PipeTransform {
 transform(items: any[], value: string, field?: string): any[] {
   if (!items) return [];
   else if(field){
    return items.filter(elem => elem[field] == value);
   }
   else return items.filter(elem => elem == value);
   
 }
}
