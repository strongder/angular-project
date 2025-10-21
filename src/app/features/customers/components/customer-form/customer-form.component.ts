import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { CustomerService } from '../../customer.service';
import { Customer, EntityId } from '../../model/customer.model';

@Component({
  selector: 'customer-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NzFormModule,
    NzInputModule,
    NzButtonModule,
    NzGridModule,
  ],
  templateUrl: './customer-form.component.html',
})
export class CustomerFormComponent implements OnInit, OnChanges {
  @Input() customerId: EntityId | null = null;
  @Input() isVisible = false;
  @Output() formSubmitted = new EventEmitter<void>();
  @Output() formClosed = new EventEmitter<void>();

  customerForm!: FormGroup;
  customerData: Customer | null = null;

  constructor(private fb: FormBuilder, private customerService: CustomerService) {}

  ngOnInit(): void {
    this.buildForm();
    if (this.customerId) this.loadCustomerData(this.customerId.id);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['customerId'] && this.customerId) {
      this.loadCustomerData(this.customerId.id);
    } else if (changes['customerId'] && !this.customerId) {
      this.buildForm(); // reset form nếu là thêm mới
    }
  }

  buildForm() {
    this.customerForm = this.fb.group({
      country: [this.customerData?.country || 'VietNam', Validators.required],
      state: [this.customerData?.state || null],
      city: [this.customerData?.city || '', Validators.required],
      address: [this.customerData?.address || ''],
      address2: [this.customerData?.address2 || ''],
      zip: [this.customerData?.zip || ''],
      phone: [this.customerData?.phone || '', [Validators.required, Validators.pattern(/^[0-9]{9,11}$/)]],
      email: [this.customerData?.email || '', [Validators.required, Validators.email]],
      title: [this.customerData?.title || ''],
      fullName: [this.customerData?.fullName || '', Validators.required],
      note: [this.customerData?.note || ''],
      image: [this.customerData?.image || null],
      name: [this.customerData?.name || '', Validators.required],
      password: [this.customerData?.password || '', this.customerId ? [] : [Validators.required, Validators.minLength(8)]],
    });
  }

  loadCustomerData(id: string) {
    this.customerService.getCustomerById(id).subscribe((data) => {
      this.customerData = data;
      this.buildForm();
      this.customerForm.patchValue(data);
    });
  }

  onSubmit() {
    if (this.customerForm.invalid) {
      this.customerForm.markAllAsTouched();
      return;
    }

    if (this.customerId) {
      const data = { id: this.customerId, ...this.customerForm.value };
      this.customerService.updateCustomer(data).subscribe(() => {
        this.formSubmitted.emit();
      });
    } else {
      this.customerService.createCustomer(this.customerForm.value).subscribe(() => {
        this.formSubmitted.emit();
      });
    }
  }

  handleOk(): void {
    if (this.customerForm.valid) {
      this.formSubmitted.emit(this.customerForm.value);
    }
  }

  handleCancel(): void {
    this.formClosed.emit();
  }
}