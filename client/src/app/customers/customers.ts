import { DatePipe } from '@angular/common';
import { Component, ElementRef, OnInit, inject, output, signal, viewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { CustomerPayload, CustomerRecord } from './customers.service';
import { CustomersFacade } from './customers.facade';
import {
  CUSTOMER_CONSTRAINTS,
  EMPTY_CUSTOMER,
  FORM_SCROLL_OPTIONS,
} from './customers.models';
import { CUSTOMER_FORM_VALIDATORS } from './customers.helpers';
import {
  normalizeCustomerPayload,
  toFormPayload,
} from './customers.helpers';

@Component({
  imports: [DatePipe, ReactiveFormsModule],
  providers: [CustomersFacade],
  selector: 'app-customers',
  templateUrl: './customers.html',
})
export class Customers implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly facade = inject(CustomersFacade);

  readonly back = output<void>();

  private readonly customerFormElement = viewChild<ElementRef<HTMLElement>>('customerFormElement');

  readonly customers = this.facade.customers;
  readonly editingCustomerId = this.facade.editingCustomerId;
  readonly pendingDeleteId = this.facade.pendingDeleteId;
  readonly deletingCustomerId = this.facade.deletingCustomerId;
  readonly isLoading = this.facade.isLoading;
  readonly isSaving = this.facade.isSaving;
  readonly errorMessage = this.facade.errorMessage;
  readonly successMessage = this.facade.successMessage;

  readonly customerForm: FormGroup<{
    name: FormControl<string>;
    phone: FormControl<string>;
    email: FormControl<string>;
    address: FormControl<string>;
    notes: FormControl<string>;
  }> = this.fb.nonNullable.group({
    name: this.fb.nonNullable.control(EMPTY_CUSTOMER.name, CUSTOMER_FORM_VALIDATORS.name),
    phone: this.fb.nonNullable.control(EMPTY_CUSTOMER.phone, CUSTOMER_FORM_VALIDATORS.phone),
    email: this.fb.nonNullable.control(EMPTY_CUSTOMER.email, CUSTOMER_FORM_VALIDATORS.email),
    address: this.fb.nonNullable.control(EMPTY_CUSTOMER.address, CUSTOMER_FORM_VALIDATORS.address),
    notes: this.fb.nonNullable.control(EMPTY_CUSTOMER.notes, CUSTOMER_FORM_VALIDATORS.notes),
  });

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.facade.loadAll();
  }

  editCustomer(customer: CustomerRecord): void {
    this.facade.resetFeedback();
    this.pendingDeleteId.set(null);
    this.editingCustomerId.set(customer.id);
    this.customerForm.setValue(toFormPayload(customer));
    this.customerFormElement()?.nativeElement.scrollIntoView?.(FORM_SCROLL_OPTIONS);
  }

  cancelEdit(): void {
    this.editingCustomerId.set(null);
    this.customerForm.reset({ ...EMPTY_CUSTOMER });
    this.facade.resetFeedback();
  }

  saveCustomer(): void {
    if (this.facade.isBusy()) {
      return;
    }
    const emailControl = this.customerForm.controls.email;
    emailControl.setValue(emailControl.value.trim(), { emitEvent: false });
    if (this.customerForm.invalid) {
      this.customerForm.markAllAsTouched();
      return;
    }
    const payload = normalizeCustomerPayload(this.customerForm.getRawValue());
    this.facade.save(payload, (): void => {
      this.customerForm.reset({ ...EMPTY_CUSTOMER });
    });
  }

  askToDelete(customerId: number): void {
    this.facade.toggleDeleteConfirmation(customerId);
  }

  deleteCustomer(customer: CustomerRecord): void {
    if (this.facade.isBusy()) {
      return;
    }
    this.facade.remove(customer.id, (): void => {
      this.customerForm.reset({ ...EMPTY_CUSTOMER });
    });
  }
}
