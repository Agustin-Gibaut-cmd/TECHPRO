import { FormControl } from '@angular/forms';

import { CustomerPayload, CustomerRecord } from './customers.service';

export interface CustomerFormControls {
  name: FormControl<string>;
  phone: FormControl<string>;
  email: FormControl<string>;
  address: FormControl<string>;
  notes: FormControl<string>;
}

export interface FieldConstraints {
  nameMaxLength: number;
  phoneMaxLength: number;
  emailMaxLength: number;
  addressMaxLength: number;
  notesMaxLength: number;
  nonWhitespacePattern: RegExp;
}

export interface FeedbackMessages {
  created: string;
  updated: string;
  deleted: string;
}

export const CUSTOMER_CONSTRAINTS: FieldConstraints = {
  nameMaxLength: 120,
  phoneMaxLength: 32,
  emailMaxLength: 254,
  addressMaxLength: 200,
  notesMaxLength: 1000,
  nonWhitespacePattern: /\S/,
};

export const CUSTOMER_MESSAGES: FeedbackMessages = {
  created: 'El cliente se registró correctamente.',
  updated: 'El cliente se actualizó correctamente.',
  deleted: 'El cliente se eliminó correctamente.',
};

export const EMPTY_CUSTOMER: CustomerPayload = {
  name: '',
  phone: '',
  email: '',
  address: '',
  notes: '',
};

export const FORM_SCROLL_OPTIONS: ScrollIntoViewOptions = {
  behavior: 'smooth',
  block: 'start',
};
