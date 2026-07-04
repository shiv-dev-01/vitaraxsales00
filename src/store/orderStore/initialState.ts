import type { OrderState } from './types';

export const initialState: OrderState = {
  customer: null,
  products: [],
  selectedShippingMethod: null,
  payment: {
    cardType: '',
    cardholderName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  },
  productGateways: {},
  productBillingModels: {},
  productCoupons: {},
  useSameAddress: true,
  isSubmitting: false,
  orderResponse: null
};