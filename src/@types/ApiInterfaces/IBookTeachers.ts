import {Icommon} from './IAuthentication';

export interface ITeachersProfileReponse extends Icommon {
  data?: ITeachersProfile[];
}

export interface ITeachersProfile {
  id: number;
  userid: number;
  firstname: string | null;
  lastname: string | null;
  email: string | null;
  phonenumber: string | null;
  country: string | null;
  city: string | null;
  dob: string | null;
  gender: string | null;
  recoveryemail: string | null;
  recoveryphonenumber: string | null;
  imagepath: string;
  levelid: number | null;
  languageid: number | null;
  nationalityid: number | null;
  createdby: number | null;
  createddate: string | null;
  modifiedby: number | null;
  modifieddate: string | null;
  deleted: number | null;
  fees: string | null;
  subjectid: number | null;
  subjectname: string | null;
  intro: string | null;
  teachexp: string | null;
  motivedesc: string | null;
  headline: string | null;
  description: string | null;
  thumbnails: string | null;
  videolink: string | null;
  videopath: string | null;
  certified_flag: number | null;
  average_rating: number | null;
  total_review: number | null;
  total_booking: number | null;
  lasttwodaybooking: number | null;
  availability: string | null;
}

export interface IPaymentUrlResponse extends Icommon {
  data: {
    url: string;
  };
}
export interface ITeacherbookingResponse extends Icommon {
  data: {
    id: number;
  };
}

export interface IReviewResponse {
  statusCode: number;
  message: string;
  data: {
    id: number;
  };
}

export interface ICommonLinks {
  commonHostLink: string;
  commonModeratorLink: string;
  commonParticipantLink: string;
}

export interface IParsedResponseData {
  classId: string;
  commonLinks: ICommonLinks;
  hostLink: string;
}

export interface IMyWhiteBoardData {
  id: string;
  userid: string;
  hostLink: string;
  response: string;
  parsedResponse?: IParsedResponseData;
}

export interface IMyWhiteBoardResponse {
  statusCode: number;
  message: string;
  data: IMyWhiteBoardData[];
}

export interface IFutureBookingResponse {
  statusCode: number;
  message: string;
  data: IFutureBookingItem[];
}

export interface IFutureBookingItem {
  credits: number;
  package: string | null;
  createdAt: string | null;
}

export interface IMonthlyResponse {
  statusCode: number;
  message: string;
  data: MonthlySubscription[];
}

export interface MonthlySubscription {
  id: number;
  userid: number;
  monthly_package_id: number;
  purchase_date: string;
  is_deleted: number;
  stripe_subscription_id: string;
  stripe_invoice_id: string;
  stripe_receipt_url: string;
  status: string;
  package_name: string;
  package_price: number;
  no_of_products: number;
  create_at: string;
  is_expired: number;
  used_bookings: number;
  remaining_bookings: number;
  stripe_subscription: StripeSubscription;
}

export interface StripeSubscription {
  id: string;
  object: string;
  application: any;
  application_fee_percent: any;
  automatic_tax: StripeAutomaticTax;
  billing_cycle_anchor: number;
  billing_cycle_anchor_config: any;
  billing_mode: StripeBillingMode;
  billing_thresholds: any;
  cancel_at: any;
  cancel_at_period_end: boolean;
  canceled_at: any;
  cancellation_details: StripeCancellationDetails;
  collection_method: string;
  created: number;
  currency: string;
  customer: string;
  days_until_due: any;
  default_payment_method: string;
  default_source: any;
  default_tax_rates: any[];
  description: any;
  discounts: any[];
  ended_at: any;
  invoice_settings: StripeInvoiceSettings;
  items: StripeSubscriptionItems;
  latest_invoice: string;
  livemode: boolean;
  metadata: StripeMetadata;
  next_pending_invoice_item_invoice: any;
  on_behalf_of: any;
  pause_collection: any;
  payment_settings: StripePaymentSettings;
  pending_invoice_item_interval: any;
  pending_setup_intent: any;
  pending_update: any;
  plan: StripePlan;
  presentment_details: StripePresentmentDetails;
  quantity: number;
  schedule: any;
  start_date: number;
  status: string;
  test_clock: any;
  transfer_data: any;
  trial_end: any;
  trial_settings: StripeTrialSettings;
  trial_start: any;
}

export interface StripeAutomaticTax {
  disabled_reason: any;
  enabled: boolean;
  liability: any;
}

export interface StripeBillingMode {
  flexible: any;
  type: string;
}

export interface StripeCancellationDetails {
  comment: any;
  feedback: any;
  reason: any;
}

export interface StripeInvoiceSettings {
  account_tax_ids: any;
  issuer: {
    type: string;
  };
}

export interface StripeSubscriptionItems {
  object: string;
  data: StripeSubscriptionItem[];
  has_more: boolean;
  total_count: number;
  url: string;
}

export interface StripeSubscriptionItem {
  id: string;
  object: string;
  billing_thresholds: any;
  created: number;
  current_period_end: number;
  current_period_start: number;
  discounts: any[];
  metadata: any[];
  plan: StripePlan;
  price: StripePrice;
  quantity: number;
  subscription: string;
  tax_rates: any[];
}

export interface StripePlan {
  id: string;
  object: string;
  active: boolean;
  amount: number;
  amount_decimal: string;
  billing_scheme: string;
  created: number;
  currency: string;
  interval: string;
  interval_count: number;
  livemode: boolean;
  metadata: any[];
  meter: any;
  nickname: any;
  product: string;
  tiers_mode: any;
  transform_usage: any;
  trial_period_days: any;
  usage_type: string;
}

export interface StripePrice {
  id: string;
  object: string;
  active: boolean;
  billing_scheme: string;
  created: number;
  currency: string;
  custom_unit_amount: any;
  livemode: boolean;
  lookup_key: any;
  metadata: any[];
  nickname: any;
  product: string;
  recurring: {
    interval: string;
    interval_count: number;
    meter: any;
    trial_period_days: any;
    usage_type: string;
  };
  tax_behavior: string;
  tiers_mode: any;
  transform_quantity: any;
  type: string;
  unit_amount: number;
  unit_amount_decimal: string;
}

export interface StripeMetadata {
  city: string;
  email: string;
  userid: string;
}

export interface StripePaymentSettings {
  payment_method_options: {
    acss_debit: any;
    bancontact: any;
    card: {
      network: any;
      request_three_d_secure: string;
    };
    customer_balance: any;
    konbini: any;
    sepa_debit: any;
    us_bank_account: any;
  };
  payment_method_types: any;
  save_default_payment_method: string;
}

export interface StripePresentmentDetails {
  presentment_currency: string;
}

export interface StripeTrialSettings {
  end_behavior: {
    missing_payment_method: string;
  };
}

// get subscription plan details

export interface SubscriptionDetailsResponse {
  statusCode: number;
  message: string;
  data: SubscriptionDetailsData;
}

export interface SubscriptionDetailsData {
  subscription: IStripeSubscription;
  invoices: StripeInvoiceList;
  paymentMethod: PaymentMethod;
  is_auto_renew: boolean;
  next_billing_date: string;
  subscription_db: SubscriptionDB[];
}

// ---------------------------
//      Subscription
// ---------------------------
export interface IStripeSubscription {
  id: string;
  object: string;
  billing_cycle_anchor: number;
  created: number;
  currency: string;
  customer: string;
  status: string;
  quantity: number;
  start_date: number;

  cancel_at: number | null;
  cancel_at_period_end: boolean;
  canceled_at: number | null;

  items: StripeSubscriptionItems;

  latest_invoice: string | null;
  metadata: Record<string, any>;
  invoice_settings: InvoiceSettings;
  billing_mode: BillingMode;
  automatic_tax: AutomaticTax;
  payment_settings: PaymentSettings;

  plan: StripePlan;
  trial_end: number | null;
  trial_start: number | null;

  // extra fields
  billing_thresholds: any;
  description: string | null;
  discounts: any[];
  ended_at: number | null;
  next_pending_invoice_item_invoice: any;
  pause_collection: any;
  pending_invoice_item_interval: any;
  pending_setup_intent: any;
  pending_update: any;
  livemode: boolean;
  presentment_details: {presentment_currency: string};
  schedule: any;
  test_clock: any;
  transfer_data: any;
}

// ---------------------------
//      Subscription Items
// ---------------------------
export interface StripeSubscriptionItems {
  object: string;
  data: StripeSubscriptionItem[];
  has_more: boolean;
  total_count: number;
  url: string;
}

export interface StripeSubscriptionItem {
  id: string;
  object: string;
  created: number;
  current_period_start: number;
  current_period_end: number;
  quantity: number;
  subscription: string;

  plan: StripePlan;
  price: StripePrice;

  discounts: any[];
  billing_thresholds: any;
  metadata: any[];
  tax_rates: any[];
}

// ---------------------------
//      Plan / Price
// ---------------------------
export interface StripePlan {
  id: string;
  object: string;
  active: boolean;
  amount: number;
  amount_decimal: string;
  billing_scheme: string;
  created: number;
  currency: string;
  interval: string;
  interval_count: number;
  livemode: boolean;
  metadata: any[];
  product: string;
}

// ---------------------------
//      Invoice List
// ---------------------------
export interface StripeInvoiceList {
  object: string;
  data: StripeInvoice[];
  has_more: boolean;
  url: string;
}

export interface StripeInvoice {
  id: string;
  object: string;
  amount_due: number;
  amount_paid: number;
  amount_remaining: number;
  created: number;
  currency: string;
  customer: string;
  customer_email: string | null;
  customer_name: string | null;
  lines: InvoiceLines;
  hosted_invoice_url: string | null;
  invoice_pdf: string | null;
  number: string;
  status: string;
  subtotal: number;
  total: number;
  billing_reason: string;
  metadata: any[];
  livemode: boolean;
}

export interface InvoiceLines {
  object: string;
  data: InvoiceLineItem[];
  total_count: number;
  has_more: boolean;
  url: string;
}

export interface InvoiceLineItem {
  id: string;
  object: string;
  amount: number;
  currency: string;
  description: string;
  quantity: number;
  period: {
    start: number;
    end: number;
  };
  metadata: Record<string, any>;
  pricing: {
    price_details: {
      price: string;
      product: string;
    };
    type: string;
    unit_amount_decimal: string;
  };
}

// ---------------------------
//      Payment Method
// ---------------------------
export interface PaymentMethod {
  id: string;
  object: string;
  billing_details: BillingDetails;
  card: CardDetails;
  created: number;
  customer: string;
  livemode: boolean;
  metadata: any[];
  type: string;
}

export interface BillingDetails {
  address: Address;
  email: string;
  name: string;
  phone: string | null;
}

export interface Address {
  city: string | null;
  country: string | null;
  line1: string | null;
  line2: string | null;
  postal_code: string | null;
  state: string | null;
}

export interface CardDetails {
  brand: string;
  country: string;
  exp_month: number;
  exp_year: number;
  last4: string;
  funding: string;
}

// ---------------------------
//      DB Subscription
// ---------------------------
export interface SubscriptionDB {
  id: number;
  userid: number;
  monthly_package_id: number;
  purchase_date: string;
  is_deleted: number;
  stripe_subscription_id: string;
  stripe_invoice_id: string;
  stripe_receipt_url: string;
  status: string;
  package_name: string;
  package_price: number;
  no_of_products: number;
  create_at: string;
  is_expired: number;
  used_bookings: number;
  remaining_bookings: number;
}

// ---------------------------
//  Supporting Types
// ---------------------------
export interface AutomaticTax {
  enabled: boolean;
  disabled_reason: string | null;
  liability: any;
}

export interface BillingMode {
  type: string;
  flexible: any;
}

export interface InvoiceSettings {
  account_tax_ids: any;
  issuer: {type: string};
}

export interface PaymentSettings {
  payment_method_options: any;
  payment_method_types: any;
  save_default_payment_method: string;
}

export interface IMonhtlyStripeCheckoutSessionResponse {
  statusCode: number;
  message: string;
  data: IMonhtlyStripeCheckoutSession;
}

export interface IMonhtlyStripeCheckoutSession {
  id: string;
  object: string;
  status: string;
  url: string | null;
  mode: 'subscription' | 'payment';
  payment_status: string;
  livemode: boolean;

  amount_subtotal: number;
  amount_total: number;
  currency: string;

  customer: string | null;
  customer_email: string | null;
  customer_creation: string | null;
  customer_details: IStripeCustomerDetails | null;

  cancel_url: string | null;
  success_url: string | null;

  expires_at: number;
  created: number;

  payment_method_types: string[];

  metadata: any;
}

export interface IStripeCustomerDetails {
  email: string | null;
  name: string | null;
  phone: string | null;
  address: IStripeAddress | null;
}

export interface IStripeAddress {
  city?: string | null;
  country?: string | null;
  line1?: string | null;
  line2?: string | null;
  postal_code?: string | null;
  state?: string | null;
}
