import { Pipe, PipeTransform } from '@angular/core';
import { CustomerService } from '../customer.service';
import { catchError, map, Observable, of } from 'rxjs';
import { Customer } from '../model/customer.model';

@Pipe({ name: 'customerStatus', standalone: true })
export class CustomerStatusPipe implements PipeTransform {
  transform(status: number): string {
    if (status === 1) return 'Hoạt động';
    if (status === 0) return 'Ngưng hoạt động';
    return 'Không xác định';
  }
}

@Pipe({ name: 'dateFormat', standalone: true })
export class DateFormatPipe implements PipeTransform {
  transform(timestamp: number | null): string {
    if (!timestamp) return '-';
    const date = new Date(timestamp);
    return date.toLocaleString('vi-VN'); 
  }
}

@Pipe({ name: 'addressFormat', standalone: true })
export class AddressFormatPipe implements PipeTransform {
  transform(customer: any): string {
    const { address, address2, city, state, country } = customer || {};
    return (
      [address, address2, city, state, country].filter(Boolean).join(', ') ||
      '-'
    );
  }
}


@Pipe({
  name: 'nameById',
  pure: true,
  standalone: true,
})
export class GetNameByIdPipe implements PipeTransform {
  constructor(private customerService: CustomerService) {}
  transform(id: string): Observable<string> {
    if (!id) return of('-');
    return this.customerService.getCustomerById(id).pipe(
      map((res: Customer) => res.fullName || '-'),
      catchError(() => of('-'))
    );
  }
}
