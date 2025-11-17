import { request }  from '../utils/request';
import { Market } from './type/market';

// Market 服务 API
/**
 * GetConfig
 * @param data 请求参数 (EmptyRequest)
 * @returns 响应结果 (ConfigReply.IData)
 */
export function getConfig(data: Market.v1.IEmptyRequest): Promise<Market.v1.ConfigReply.IData> {
  return request<Market.v1.ConfigReply.IData>({
    url: '/config/get',
    method: 'post',
    data: data
  });
}

/**
 * GetResInfo
 * @param data 请求参数 (ResInfoRequest)
 * @returns 响应结果 (ResInfoReply.IData)
 */
export function getResInfo(data: Market.v1.IResInfoRequest): Promise<Market.v1.ResInfoReply.IData> {
  return request<Market.v1.ResInfoReply.IData>({
    url: '/config/get-res',
    method: 'post',
    data: data
  });
}

/**
 * GetMain
 * @param data 请求参数 (EmptyRequest)
 * @returns 响应结果 (MainReply.IData)
 */
export function getMain(data: Market.v1.IEmptyRequest): Promise<Market.v1.MainReply.IData> {
  return request<Market.v1.MainReply.IData>({
    url: '/config/main/get',
    method: 'post',
    data: data
  });
}

/**
 * GetAppInfo
 * @param data 请求参数 (AppInfoRequest)
 * @returns 响应结果 (AppInfoReply.IData)
 */
export function getAppInfo(data: Market.v1.IAppInfoRequest): Promise<Market.v1.AppInfoReply.IData> {
  return request<Market.v1.AppInfoReply.IData>({
    url: '/config/app/get',
    method: 'post',
    data: data
  });
}

