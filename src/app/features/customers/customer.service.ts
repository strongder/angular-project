import { Injectable } from '@angular/core';
import { ApiService } from '../../shared/api/api.service';
import { Customer, CreateCustomerRequest, UpdateCustomerRequest, CustomerListResponse } from './model/customer.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CustomerService {
    constructor(private api: ApiService) {}

    getCustomerById(id: string): Observable<Customer> {
        return this.api.get(`/customer/${id}`);
    }

    getAllCustomers(params?: Record<string, any>): Observable<CustomerListResponse> {
            return this.api.get('/customers', params);
    }

    createCustomer(data: CreateCustomerRequest): Observable<Customer> {
        return this.api.post('/customer', data);
    }

    updateCustomer(data: UpdateCustomerRequest): Observable<Customer> {
        return this.api.post(`/customer`, data);
    }

    deleteCustomer(id: string): Observable<any> {
        return this.api.delete(`/customer/${id}`);
    }
}