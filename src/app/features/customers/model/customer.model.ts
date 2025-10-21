import { Pagination } from "../../../shared/models/pagination.model";


export enum CustomerStatus {
  ACTIVE = 1,
  INACTIVE = 0,
}

export interface EntityId {
  entityType: string;
  id: string;
}

export interface Customer {
  id: EntityId;
  createdTime: number;
  additionalInfo?: any;
  country: string;
  state: string;
  city: string;
  address: string;
  address2?: string;
  zip?: string;
  phone?: string;
  email?: string;
  title: string;
  fullName: string;
  tenantId: EntityId;
  externalId?: string | null;
  username?: string | null;
  password?: string | null;
  status: number;
  isDelete: number;
  note?: string;
  image?: string | null;
  fileAttachId?: string | null;
  createdBy: EntityId;
  updatedTime?: number | null;
  updatedBy?: EntityId | null;
  name: string;
}


export interface CreateCustomerRequest {
  country: string;
  state: string;
  city: string;
  address: string;
  address2?: string;
  zip?: string;
  phone?: string;
  email: string;
  title: string;
  fullName: string;
  note?: string;
}

export interface UpdateCustomerRequest extends Partial<CreateCustomerRequest> {
  id: string; 
}


export interface CustomerListResponse extends Pagination<Customer> {}



export const data = [
        {
            "id": {
                "entityType": "CUSTOMER",
                "id": "e559f970-acc1-11f0-982f-fbcd49173e27"
            },
            "createdTime": 1760860922503,
            "additionalInfo": null,
            "country": "Vietnam",
            "state": "Binh Dinh",
            "city": "HaNoi",
            "address": "HaNoi, HaNi2",
            "address2": "HaNoi, HaNi1",
            "zip": "246",
            "phone": "0355811123",
            "email": "32143S22@gmail.com",
            "title": "wwwwwwwwwfffffffffffffffffxxxxxxxxxxxxxxxxxxxxxxxxx",
            "fullName": "wwwwwwwwwfffffffffffffffffxxxxxxxxxxxxxxxxxxxxxxxxx",
            "tenantId": {
                "entityType": "TENANT",
                "id": "1633c5a0-1275-11ef-83f5-11ff0d16b316"
            },
            "externalId": null,
            "username": null,
            "password": null,
            "status": 1,
            "isDelete": 0,
            "note": "",
            "image": null,
            "fileAttachId": null,
            "createdBy": {
                "entityType": "USER",
                "id": "5c415cf0-7689-11f0-9b25-7b96a1566dba"
            },
            "updatedTime": null,
            "updatedBy": null,
            "name": "wwwwwwwwwfffffffffffffffffxxxxxxxxxxxxxxxxxxxxxxxxx"
        },
        {
            "id": {
                "entityType": "CUSTOMER",
                "id": "6f4fed20-acc1-11f0-982f-fbcd49173e27"
            },
            "createdTime": 1760860724466,
            "additionalInfo": null,
            "country": "Vietnam",
            "state": "Binh Dinh",
            "city": "HaNoi",
            "address": "HaNoi, HaNi2",
            "address2": "HaNoi, HaNi1",
            "zip": "246",
            "phone": "0355811119",
            "email": "32143S2222@gmail.com",
            "title": "1122324",
            "fullName": "1122324",
            "tenantId": {
                "entityType": "TENANT",
                "id": "1633c5a0-1275-11ef-83f5-11ff0d16b316"
            },
            "externalId": null,
            "username": null,
            "password": null,
            "status": 1,
            "isDelete": 0,
            "note": "",
            "image": null,
            "fileAttachId": null,
            "createdBy": {
                "entityType": "USER",
                "id": "5c415cf0-7689-11f0-9b25-7b96a1566dba"
            },
            "updatedTime": null,
            "updatedBy": null,
            "name": "1122324"
        },
        {
            "id": {
                "entityType": "CUSTOMER",
                "id": "51758fd0-acc1-11f0-982f-fbcd49173e27"
            },
            "createdTime": 1760860674381,
            "additionalInfo": null,
            "country": "Vietnam",
            "state": "Binh Dinh",
            "city": "HaNoi",
            "address": "HaNoi, HaNi2",
            "address2": "HaNoi, HaNi1",
            "zip": "246",
            "phone": "0355811110",
            "email": "vivan9@gmail.com",
            "title": "1122324",
            "fullName": "1122324",
            "tenantId": {
                "entityType": "TENANT",
                "id": "1633c5a0-1275-11ef-83f5-11ff0d16b316"
            },
            "externalId": null,
            "username": null,
            "password": null,
            "status": 1,
            "isDelete": 0,
            "note": "",
            "image": null,
            "fileAttachId": null,
            "createdBy": {
                "entityType": "USER",
                "id": "5c415cf0-7689-11f0-9b25-7b96a1566dba"
            },
            "updatedTime": null,
            "updatedBy": null,
            "name": "1122324"
        },
        {
            "id": {
                "entityType": "CUSTOMER",
                "id": "0b708370-acb0-11f0-982f-fbcd49173e27"
            },
            "createdTime": 1760853255463,
            "additionalInfo": null,
            "country": "Vietnam",
            "state": "3453q",
            "city": "3453454qq",
            "address": "34342323qư",
            "address2": "23454564qq",
            "zip": "246q",
            "phone": "0375456767",
            "email": "estry6i@gmail.com",
            "title": "HNuyn2434s",
            "fullName": "HNuyn2434s",
            "tenantId": {
                "entityType": "TENANT",
                "id": "1633c5a0-1275-11ef-83f5-11ff0d16b316"
            },
            "externalId": null,
            "username": null,
            "password": null,
            "status": 1,
            "isDelete": 0,
            "note": "",
            "image": null,
            "fileAttachId": null,
            "createdBy": {
                "entityType": "USER",
                "id": "5c415cf0-7689-11f0-9b25-7b96a1566dba"
            },
            "updatedTime": 1760859453494,
            "updatedBy": {
                "entityType": "USER",
                "id": "5c415cf0-7689-11f0-9b25-7b96a1566dba"
            },
            "name": "HNuyn2434s"
        },
        {
            "id": {
                "entityType": "CUSTOMER",
                "id": "1aa74930-ac99-11f0-982f-fbcd49173e27"
            },
            "createdTime": 1760843402563,
            "additionalInfo": null,
            "country": "Vietnam",
            "state": "3453q",
            "city": "3453454qq",
            "address": "34342323qư",
            "address2": "23454564qq",
            "zip": "246q",
            "phone": "0375456761",
            "email": "1234345dg@gmail.com",
            "title": "HNuyn2434123",
            "fullName": "HNuyn2434123",
            "tenantId": {
                "entityType": "TENANT",
                "id": "1633c5a0-1275-11ef-83f5-11ff0d16b316"
            },
            "externalId": null,
            "username": null,
            "password": null,
            "status": 1,
            "isDelete": 0,
            "note": "122435445s",
            "image": null,
            "fileAttachId": null,
            "createdBy": {
                "entityType": "USER",
                "id": "5c415cf0-7689-11f0-9b25-7b96a1566dba"
            },
            "updatedTime": 1760853225311,
            "updatedBy": {
                "entityType": "USER",
                "id": "5c415cf0-7689-11f0-9b25-7b96a1566dba"
            },
            "name": "HNuyn2434123"
        },
        {
            "id": {
                "entityType": "CUSTOMER",
                "id": "7925eec0-8c65-11f0-bc1d-65361086c993"
            },
            "createdTime": 1757302790060,
            "additionalInfo": {},
            "country": "Vietnam",
            "state": "3453q",
            "city": "3453454qq",
            "address": "34342323qư",
            "address2": "23454564qq",
            "zip": "246q",
            "phone": "0972888111",
            "email": "Lalala21313@gmail.com",
            "title": "Vam Dao",
            "fullName": "Vam Dao",
            "tenantId": {
                "entityType": "TENANT",
                "id": "1633c5a0-1275-11ef-83f5-11ff0d16b316"
            },
            "externalId": null,
            "username": null,
            "password": null,
            "status": 1,
            "isDelete": 0,
            "note": "",
            "image": null,
            "fileAttachId": null,
            "createdBy": {
                "entityType": "USER",
                "id": "f7426250-1ca1-11ef-b5ed-853e99d74a6a"
            },
            "updatedTime": 1760853939706,
            "updatedBy": {
                "entityType": "USER",
                "id": "5c415cf0-7689-11f0-9b25-7b96a1566dba"
            },
            "name": "Vam Dao"
        },
        {
            "id": {
                "entityType": "CUSTOMER",
                "id": "dc428940-1678-11f0-bf6e-71175106fa8b"
            },
            "createdTime": 1744336879572,
            "additionalInfo": {},
            "country": "Vietnam",
            "state": "3453q",
            "city": "3453454qq",
            "address": "34342323qư",
            "address2": "23454564qq",
            "zip": "246q",
            "phone": "0975666555",
            "email": "eeetry6i@gmail.com",
            "title": "Lady bug1",
            "fullName": "Lady bug1",
            "tenantId": {
                "entityType": "TENANT",
                "id": "1633c5a0-1275-11ef-83f5-11ff0d16b316"
            },
            "externalId": null,
            "username": null,
            "password": null,
            "status": 2,
            "isDelete": 0,
            "note": "dkk",
            "image": null,
            "fileAttachId": null,
            "createdBy": {
                "entityType": "USER",
                "id": "f7426250-1ca1-11ef-b5ed-853e99d74a6a"
            },
            "updatedTime": 1760859446669,
            "updatedBy": {
                "entityType": "USER",
                "id": "5c415cf0-7689-11f0-9b25-7b96a1566dba"
            },
            "name": "Lady bug1"
        },
        {
            "id": {
                "entityType": "CUSTOMER",
                "id": "dd482190-15f8-11f0-bf6e-71175106fa8b"
            },
            "createdTime": 1744281905705,
            "additionalInfo": {},
            "country": "Vietnam",
            "state": "3453q",
            "city": "3453454qq",
            "address": "34342323qư",
            "address2": "23454564qq",
            "zip": "246q",
            "phone": "0819001358",
            "email": "ss@gmail.com",
            "title": "Tapntt",
            "fullName": "Tapntt",
            "tenantId": {
                "entityType": "TENANT",
                "id": "1633c5a0-1275-11ef-83f5-11ff0d16b316"
            },
            "externalId": null,
            "username": null,
            "password": null,
            "status": 1,
            "isDelete": 0,
            "note": "",
            "image": null,
            "fileAttachId": null,
            "createdBy": {
                "entityType": "USER",
                "id": "f7426250-1ca1-11ef-b5ed-853e99d74a6a"
            },
            "updatedTime": 1760853235333,
            "updatedBy": {
                "entityType": "USER",
                "id": "5c415cf0-7689-11f0-9b25-7b96a1566dba"
            },
            "name": "Tapntt"
        },
        {
            "id": {
                "entityType": "CUSTOMER",
                "id": "f1d26d10-106b-11f0-a2c8-a3e16da724af"
            },
            "createdTime": 1743671625313,
            "additionalInfo": null,
            "country": null,
            "state": null,
            "city": null,
            "address": null,
            "address2": null,
            "zip": null,
            "phone": "0972888999",
            "email": null,
            "title": "1 To Dieu",
            "fullName": "1 To Dieu",
            "tenantId": {
                "entityType": "TENANT",
                "id": "1633c5a0-1275-11ef-83f5-11ff0d16b316"
            },
            "externalId": null,
            "username": null,
            "password": null,
            "status": 1,
            "isDelete": 0,
            "note": "",
            "image": null,
            "fileAttachId": null,
            "createdBy": {
                "entityType": "USER",
                "id": "f7426250-1ca1-11ef-b5ed-853e99d74a6a"
            },
            "updatedTime": null,
            "updatedBy": null,
            "name": "1 To Dieu"
        },
        {
            "id": {
                "entityType": "CUSTOMER",
                "id": "7dd573b1-0316-11f0-b18c-df07f8fedc80"
            },
            "createdTime": 1742205558379,
            "additionalInfo": null,
            "country": "Vietnam",
            "state": "3453q",
            "city": "3453454qq",
            "address": "34342323qư",
            "address2": "23454564qq",
            "zip": "246q",
            "phone": "0373480527",
            "email": "1234345d33g2@gmail.com",
            "title": "CH26601",
            "fullName": "CH26601",
            "tenantId": {
                "entityType": "TENANT",
                "id": "1633c5a0-1275-11ef-83f5-11ff0d16b316"
            },
            "externalId": null,
            "username": null,
            "password": null,
            "status": 1,
            "isDelete": 0,
            "note": "s",
            "image": null,
            "fileAttachId": null,
            "createdBy": null,
            "updatedTime": 1760853220075,
            "updatedBy": {
                "entityType": "USER",
                "id": "5c415cf0-7689-11f0-9b25-7b96a1566dba"
            },
            "name": "CH26601"
        }
    ];