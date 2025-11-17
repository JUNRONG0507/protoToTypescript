import { request }  from '../utils/request';
import { Payment } from './type/payment';

// Payment 服务 API
/**
 * CreateOrder
 * @param data 请求参数 (CreateOrderRequest)
 * @returns 响应结果 (CreateOrderReply.IData)
 */
export function createOrder(data: Payment.v1.ICreateOrderRequest): Promise<Payment.v1.CreateOrderReply.IData> {
  return request<Payment.v1.CreateOrderReply.IData>({
    url: '/pay/order/create',
    method: 'post',
    data: data
  });
}

/**
 * QueryOrder
 * @param data 请求参数 (QueryOrderRequest)
 * @returns 响应结果 (QueryOrderReply.IData)
 */
export function queryOrder(data: Payment.v1.IQueryOrderRequest): Promise<Payment.v1.QueryOrderReply.IData> {
  return request<Payment.v1.QueryOrderReply.IData>({
    url: '/pay/order/query',
    method: 'post',
    data: data
  });
}

