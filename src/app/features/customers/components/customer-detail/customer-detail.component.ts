import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
  OnChanges,
} from '@angular/core';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { AsyncPipe, NgIf } from '@angular/common';
import { Customer, EntityId } from '../../model/customer.model';
import { CustomerService } from '../../customer.service';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { CustomerStatusPipe, DateFormatPipe, GetNameByIdPipe } from '../../pipe/customer.pipe';

@Component({
  selector: 'customer-detail',
  standalone: true,
  imports: [NzModalModule, NzGridModule, NgIf, GetNameByIdPipe, DateFormatPipe, CustomerStatusPipe, AsyncPipe],
  templateUrl: './customer-detail.component.html',
  styleUrls: ['./customer-detail.component.scss'],
})
export class CustomerDetail implements OnChanges {
  @Input() isVisible = false; // để điều khiển hiển thị modal
  @Input() customerId: EntityId | null = null; // dữ liệu khách hàng

  @Output() closed = new EventEmitter<void>(); // emit khi modal đóng
  customer: Customer | null = null; // dữ liệu khách hàng
  constructor(private customerService: CustomerService) {}

  ngOnChanges(changes: SimpleChanges) {
    if (changes['customerId'] && this.customerId) {
      this.customer = null;
      this.customerService
        .getCustomerById(this.customerId.id)
        .subscribe((customer) => {
          this.customer = customer;
        });
    }
  }
  handleOk() {
    this.isVisible = false;
    this.closed.emit();
  }

  handleCancel() {
    this.isVisible = false;
    this.closed.emit();
  }
}
