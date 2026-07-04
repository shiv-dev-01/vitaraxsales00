import axios from 'axios';
import { baseService } from './base';
import { API_ENDPOINTS } from '../endpoints';
import { SITE_ID } from '../../config';
import { useProductLineStore } from '../../../store/productLineStore';

export interface CouponValidationResponse {
  status: number;
  message: string;
  discount_percent: string;
  discount_amount: string;
  minimum_purchase: string;
}

export interface CreateCouponResponse {
  status: number;
  message: string;
}

export interface CreateCouponData {
  name: string;
  code: string;
  description: string;
  percent: number;
  minimum_purchase: number;
  date: string;
  total: number;
  per_customer: number;
  per_code: number;
  per_code_per_customer: number;
}

export const couponService = {
  validateCoupon: async (
    code: string,
    productId: number,
    email: string
  ): Promise<CouponValidationResponse> => {
    try {
      const response = await axios.post(API_ENDPOINTS.VALIDATE_COUPON, {
        site_id: SITE_ID,
        promo_codes: code,
        product_id: productId,
        email,
      });
      return response.data;
    } catch (error) {
      return {
        status: 0,
        message: 'Failed to validate coupon',
        discount_percent: '0',
        discount_amount: '0',
        minimum_purchase: '0'
      };
    }
  },

  createCoupon: async (data: CreateCouponData): Promise<CreateCouponResponse> => {
    const productLine = useProductLineStore.getState().selectedLine;
    const api = baseService.api.createInstance(productLine);

    try {
      const response = await api.post(API_ENDPOINTS.CREATE_COUPON, data);
      return response.data;
    } catch (error) {
      throw baseService.handleError(error, 'Failed to create coupon');
    }
  }
};