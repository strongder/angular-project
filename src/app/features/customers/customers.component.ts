import { Component, ViewChild } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzTableModule } from 'ng-zorro-antd/table';
import { CustomerDetail } from './components/customer-detail/customer-detail.component';
import { Customer, EntityId } from './model/customer.model';
import { NgForOf } from '@angular/common';
import { CustomerService } from './customer.service';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { CommonModule } from '@angular/common';
import { CustomerFormComponent } from './components/customer-form/customer-form.component';
import { NzFlexModule } from 'ng-zorro-antd/flex';
import { CustomerStatusPipe } from './pipe/customer.pipe';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [
    NzDividerModule,
    NzTableModule,
    NzGridModule,
    NzCardModule,
    NzFlexModule,
    NzButtonModule,
    NzModalModule,
    CustomerDetail,
    CustomerStatusPipe,
    NzIconModule,
    NgForOf,
    CustomerFormComponent,
    CommonModule,
  ],
  templateUrl: './customers.component.html',
  styleUrl: './customers.component.scss',
})
export class Customers {
  customers: Customer[] = []; // dữ liệu từ API
  selectedCustomerId: EntityId | null = null; // khách hàng được chọn để xem chi tiết
  isViewDetail = false; // trạng thái hiển thị chi tiết khách hàng
  isFormVisible = false; // Thêm thuộc tính để điều khiển hiển thị form
  loading = false;
  params = {
    page: 0,
    pageSize: 10,
    sortProperty: 'createdTime',
    sortOrder: 'DESC',
  };
  pagination = {
    page: 1,
    pageSize: 10,
    totalElements: 0,
    totalPages: 0,
  };

  constructor(private customerService: CustomerService) {}

  ngOnInit() {
    this.loadCustomers();
  }
  private loadCustomers() {
    this.loading = true;
    this.customerService.getAllCustomers(this.params).subscribe({
      next: (response) => {
        console.log('Customers loaded', response);
        this.customers = response.data;
        this.loading = false;
        this.pagination.totalElements = response.totalElements;
        this.pagination.totalPages = response.totalPages;
        this.pagination.pageSize = this.params.pageSize;
        this.pagination.page = this.params.page + 1;
      },
      error: (error) => {
        console.error('Failed to load customers', error);
        this.loading = false;
      },
    });
  }
  openViewDetail(entityId: EntityId) {
    this.selectedCustomerId = entityId;
    this.isViewDetail = true;
  }
  handleViewClosed() {
    this.isViewDetail = false;
  }

  confirmDelete(id: string) {
    if (window.confirm('Bạn có chắc chắn muốn xóa khách hàng này?')) {
      this.customerService.deleteCustomer(id).subscribe({
        next: () => {
          console.log('Customer deleted');
          this.loadCustomers();
        },
        error: (error) => {
          console.error('Failed to delete customer', error);
        },
      });
    }
    alert('Đã xóa khách hàng thành công');
  }

  onChangePage(page: number) {
    this.params.page = page - 1;
    this.loadCustomers();
  }

  @ViewChild('customerFormComponent')
  customerFormComponent!: CustomerFormComponent;

  openNewForm() {
    this.selectedCustomerId = null;
    this.isFormVisible = true;
  }

  showFormModal(entityId: EntityId) {
    this.selectedCustomerId = entityId;
    this.isFormVisible = true;
  }

  cancelForm() {
    this.handleFormClosed();
  }

  submitForm() {
    if (this.customerFormComponent) {
      this.customerFormComponent.onSubmit();
    }
  }

  reloadAfterSubmit() {
    this.handleFormClosed();
    this.loadCustomers();
  }

  handleFormClosed() {
    this.isFormVisible = false;
    this.selectedCustomerId = null;
  }
}
