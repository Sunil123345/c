import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomerService } from './customer-service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html'
})
export class App implements OnInit {

  customers: any[] = [];
  filteredCustomers: any[] = [];
  pagedCustomers: any[] = [];

  customer: any = {
  custid: 0,
  custname: '',
  email: '',
  phone: '',
  gender: '',
  address: '',
  cid: 0,
  stid: 0,
  cityid: 0
  };

  countries: any[] = [];
  states: any[] = [];
  cities: any[] = [];

  searchText: string = '';
  isEdit: boolean = false;

  constructor(private cs: CustomerService) {}


  ngOnInit(): void {
    this.loadCustomers();
    this.loadCountries();
  }


  loadCountries() {
    this.cs.getCountries().subscribe(res => {
      this.countries = res;
    });
  }

  onCountryChange() {
    this.states = [];
    this.cities = [];
    this.customer.stid = 0;
    this.customer.cityid = 0;

    if (this.customer.cid > 0) {
      this.cs.getStates(this.customer.cid).subscribe(res => {
        this.states = res;
      });
    }
  }

  onStateChange() {
    this.cities = [];
    this.customer.cityid = 0;

    if (this.customer.stid > 0) {
      this.cs.getCities(this.customer.stid).subscribe(res => {
        this.cities = res;
      });
    }
  }

  loadCustomers() {
    this.cs.getCustomers().subscribe(res => {
      this.customers = res;
      this.applyFilter();
    });
  }

  onSubmit(form: any) {
    if (this.isEdit) {
      this.cs.updateCustomer(this.customer.custid, this.customer)
        .subscribe(() => {
          Swal.fire('Updated!', 'Customer record has been updated.', 'success');
          this.loadCustomers();
                   this.resetForm(form);
        });
    } else {
      this.cs.addCustomer(this.customer).subscribe({
  next: () => {
    Swal.fire('Added!', 'New customer has been added.', 'success');
    this.loadCustomers();

    this.resetForm(form);
  },
  error: err => {
    Swal.fire('Error!', err.error?.message || 'Insert failed', 'error');
  }
});
    }
  }

  onEdit(cust: any) {
  this.customer = {
    custid: cust.custid,
    custname: cust.custname,
    email: cust.email,
    phone: cust.phone,
    gender: cust.gender,
    address: cust.address,
    cid: cust.cid,
    stid: cust.stid,
    cityid: cust.cityid
  };

  this.isEdit = true;
  this.onCountryChange();
  setTimeout(() => this.onStateChange(), 200);
}

  onDelete(custid: number) {
    if (confirm('Are you sure?')) {
      this.cs.deleteCustomer(custid).subscribe(() => {
        Swal.fire('Deleted!', 'Customer record has been deleted.', 'success');
        this.loadCustomers();
      });
    }
  }

  resetForm(form: any) {
    form.resetForm();
    this.isEdit = false;

   this.customer = {
    custid: 0,
    custname: '',
    email: '',
    phone: '',
    gender: '',
    address: '',
    cid: 0,
    stid: 0,
    cityid: 0
    };
  }


  applyFilter() {
    this.filteredCustomers = this.customers.filter(c =>
      c.custname.toLowerCase().includes(this.searchText.toLowerCase()) ||
      c.email.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }


}
