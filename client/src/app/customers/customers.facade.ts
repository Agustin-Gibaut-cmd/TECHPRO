import { Injectable, WritableSignal, inject, signal } from '@angular/core';
import { Observable, finalize } from 'rxjs';
import { extractErrorMessage } from '../error.utils';
import {
  CustomerPayload,
  CustomerRecord,
  CustomersService,
} from './customers.service';
import { CUSTOMER_MESSAGES, EMPTY_CUSTOMER } from './customers.models';
import { upsertCustomerSorted } from './customers.helpers';
@Injectable()
export class CustomersFacade {
  private readonly customersService: CustomersService =
    inject(CustomersService);
  readonly customers: WritableSignal<CustomerRecord[]> =
    signal<CustomerRecord[]>([]);
  readonly editingCustomerId: WritableSignal<number | null> =
    signal<number | null>(null);
  readonly pendingDeleteId: WritableSignal<number | null> =
    signal<number | null>(null);
  readonly deletingCustomerId: WritableSignal<number | null> =
    signal<number | null>(null);
  readonly isLoading: WritableSignal<boolean> =
    signal<boolean>(false);
  readonly isSaving: WritableSignal<boolean> =
    signal<boolean>(false);
  readonly errorMessage: WritableSignal<string | null> =
    signal<string | null>(null);
  readonly successMessage: WritableSignal<string | null> =
    signal<string | null>(null);
  isBusy(): boolean {
    return (
      this.isSaving() ||
      this.deletingCustomerId() !== null
    );
  }
  resetFeedback(): void {
    this.errorMessage.set(null);
    this.successMessage.set(null);
  }
  loadAll(): void {
    this.resetFeedback();
    this.isLoading.set(true);
    this.customersService
      .list()
      .pipe(finalize((): void => this.isLoading.set(false)))
      .subscribe({
        next: (items: CustomerRecord[]): void =>
          this.customers.set(items),
        error: (err: unknown): void =>
          this.errorMessage.set(extractErrorMessage(err)),
      });
  }
  save(payload: CustomerPayload, onCompleted: () => void): void {
    this.resetFeedback();
    this.isSaving.set(true);
    const editingId: number | null =
      this.editingCustomerId();
    const request$: Observable<CustomerRecord> =
      editingId === null
        ? this.customersService.create(payload)
        : this.customersService.update(editingId, payload);
    request$
      .pipe(finalize((): void => this.isSaving.set(false)))
      .subscribe({
        next: (saved: CustomerRecord): void => {
          this.customers.update(
            (items: CustomerRecord[]): CustomerRecord[] =>
              upsertCustomerSorted(items, saved),
          );
          this.editingCustomerId.set(null);
          onCompleted();
          this.successMessage.set(
            editingId === null
              ? CUSTOMER_MESSAGES.created
              : CUSTOMER_MESSAGES.updated,
          );
        },
        error: (err: unknown): void =>
          this.errorMessage.set(extractErrorMessage(err)),
      });
  }
  toggleDeleteConfirmation(customerId: number): void {
    this.pendingDeleteId.update(
      (current: number | null): number | null =>
        current === customerId ? null : customerId,
    );
    this.errorMessage.set(null);
  }
  remove(customerId: number, onEditedDeleted: () => void): void {
    this.resetFeedback();
    this.deletingCustomerId.set(customerId);
    this.customersService
      .delete(customerId)
      .pipe(finalize((): void => this.deletingCustomerId.set(null)))
      .subscribe({
        next: (): void => {
          this.customers.update(
            (items: CustomerRecord[]): CustomerRecord[] =>
              items.filter(
                (item: CustomerRecord): boolean =>
                  item.id !== customerId,
              ),
          );
          if (this.editingCustomerId() === customerId) {
            this.editingCustomerId.set(null);
            onEditedDeleted();
          }
          this.pendingDeleteId.set(null);
          this.successMessage.set(CUSTOMER_MESSAGES.deleted);
        },
        error: (err: unknown): void =>
          this.errorMessage.set(extractErrorMessage(err)),
      });
  }
}
