import { baseApi } from '@/shared/api';
import type { Product, ProductsResponse } from '@/entities/product';

interface ProductsParams {
  limit?: number;
  skip?: number;
  q?: string;
}

export const productsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProducts: build.query<ProductsResponse, ProductsParams | void>({
      query: (params = {}) => {
        const search = params?.q?.trim();
        if (search) {
          return { url: '/products/search', params: { q: search, limit: params?.limit, skip: params?.skip } };
        }
        return {
          url: '/products',
          params: { limit: params?.limit ?? 12, skip: params?.skip ?? 0 },
        };
      },
    }),
    getProductById: build.query<Product, number>({
      query: (id) => ({ url: `/products/${id}` }),
    }),
  }),
});

export const { useGetProductsQuery, useGetProductByIdQuery } = productsApi;
