import { Validators } from '@angular/forms';

import { CustomerPayload, CustomerRecord } from './customers.service';
import {
  CUSTOMER_CONSTRAINTS,
  FieldConstraints,
} from './customers.models';

export const CUSTOMER_FORM_VALIDATORS = {
  name: [
    Validators.required,
    Validators.pattern(CUSTOMER_CONSTRAINTS.nonWhitespacePattern),
    Validators.maxLength(CUSTOMER_CONSTRAINTS.nameMaxLength),
  ],
  phone: [
    Validators.required,
    Validators.pattern(CUSTOMER_CONSTRAINTS.nonWhitespacePattern),
    Validators.maxLength(CUSTOMER_CONSTRAINTS.phoneMaxLength),
  ],
  email: [
    Validators.email,
    Validators.maxLength(CUSTOMER_CONSTRAINTS.emailMaxLength),
  ],
  address: [
    Validators.maxLength(CUSTOMER_CONSTRAINTS.addressMaxLength),
  ],
  notes: [
    Validators.maxLength(CUSTOMER_CONSTRAINTS.notesMaxLength),
  ],
};

export const normalizeCustomerPayload = (
  raw: CustomerPayload,
): CustomerPayload => ({
  name: raw.name.trim(),
  phone: raw.phone.trim(),
  email: raw.email.trim().toLowerCase(),
  address: raw.address.trim(),
  notes: raw.notes.trim(),
});

export const toFormPayload = (
  customer: CustomerRecord,
): CustomerPayload => ({
  name: customer.name,
  phone: customer.phone,
  email: customer.email,
  address: customer.address,
  notes: customer.notes,
});

export const upsertCustomerSorted = (
  items: CustomerRecord[],
  saved: CustomerRecord,
): CustomerRecord[] =>
  [
    ...items.filter(
      (item: CustomerRecord): boolean => item.id !== saved.id,
    ),
    saved,
  ].sort(
    (a: CustomerRecord, b: CustomerRecord): number =>
      a.name.localeCompare(b.name),
  );
