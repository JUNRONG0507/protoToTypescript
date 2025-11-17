import { request }  from '../utils/request';
import { Account } from './type/account';

// Account 服务 API
/**
 * LoginPhone
 * @param data 请求参数 (PhoneLoginRequest)
 * @returns 响应结果 (LoginReply.IData)
 */
export function loginPhone(data: Account.v1.IPhoneLoginRequest): Promise<Account.v1.LoginReply.IData> {
  return request<Account.v1.LoginReply.IData>({
    url: '/account/login/phone',
    method: 'post',
    data: data
  });
}

/**
 * GetWxQRSign
 * @param data 请求参数 (WxQRSignRequest)
 * @returns 响应结果 (SignReply.IData)
 */
export function getWxQRSign(data: Account.v1.IWxQRSignRequest): Promise<Account.v1.SignReply.IData> {
  return request<Account.v1.SignReply.IData>({
    url: '/account/login/wx-qrsign',
    method: 'post',
    data: data
  });
}

/**
 * GetWxQRPCState
 * @param data 请求参数 (WxQRPCRequest)
 * @returns 响应结果 (StateReply.IData)
 */
export function getWxQRPCState(data: Account.v1.IWxQRPCRequest): Promise<Account.v1.StateReply.IData> {
  return request<Account.v1.StateReply.IData>({
    url: '/account/login/wx-qrstate',
    method: 'post',
    data: data
  });
}

/**
 * LoginWxQRCode
 * @param data 请求参数 (WxQRCodeRequest)
 * @returns 响应结果 (LoginReply.IData)
 */
export function loginWxQRCode(data: Account.v1.IWxQRCodeRequest): Promise<Account.v1.LoginReply.IData> {
  return request<Account.v1.LoginReply.IData>({
    url: '/account/login/wx-qrcode',
    method: 'post',
    data: data
  });
}

/**
 * GenerateQRCodeSession
 * @param data 请求参数 (QRCodeSessionRequest)
 * @returns 响应结果 (QRCodeSessionReply.IData)
 */
export function generateQRCodeSession(data: Account.v1.IQRCodeSessionRequest): Promise<Account.v1.QRCodeSessionReply.IData> {
  return request<Account.v1.QRCodeSessionReply.IData>({
    url: '/account/qr-session/generate',
    method: 'post',
    data: data
  });
}

/**
 * SubmitLoginSessionData
 * @param data 请求参数 (SubmitLoginSessionRequest)
 * @returns 响应结果 (IResultReply)
 */
export function submitLoginSessionData(data: Account.v1.ISubmitLoginSessionRequest): Promise<Account.v1.IResultReply> {
  return request<Account.v1.IResultReply>({
    url: '/account/qr-session/login/submit',
    method: 'post',
    data: data
  });
}

/**
 * QueryLoginSessionResult
 * @param data 请求参数 (QueryLoginSessionRequest)
 * @returns 响应结果 (LoginReply.IData)
 */
export function queryLoginSessionResult(data: Account.v1.IQueryLoginSessionRequest): Promise<Account.v1.LoginReply.IData> {
  return request<Account.v1.LoginReply.IData>({
    url: '/account/qr-session/login/query',
    method: 'post',
    data: data
  });
}

/**
 * LoginDevice
 * @param data 请求参数 (DeviceAuth)
 * @returns 响应结果 (LoginReply.IData)
 */
export function loginDevice(data: Account.v1.IDeviceAuth): Promise<Account.v1.LoginReply.IData> {
  return request<Account.v1.LoginReply.IData>({
    url: '/account/login/device',
    method: 'post',
    data: data
  });
}

/**
 * Bind
 * @param data 请求参数 (BindRequest)
 * @returns 响应结果 (IResultReply)
 */
export function bind(data: Account.v1.IBindRequest): Promise<Account.v1.IResultReply> {
  return request<Account.v1.IResultReply>({
    url: '/account/bind',
    method: 'post',
    data: data
  });
}

/**
 * Unbind
 * @param data 请求参数 (BindRequest)
 * @returns 响应结果 (IResultReply)
 */
export function unbind(data: Account.v1.IBindRequest): Promise<Account.v1.IResultReply> {
  return request<Account.v1.IResultReply>({
    url: '/account/unbind',
    method: 'post',
    data: data
  });
}

/**
 * Logout
 * @param data 请求参数 (EmptyRequest)
 * @returns 响应结果 (IResultReply)
 */
export function logout(data: Account.v1.IEmptyRequest): Promise<Account.v1.IResultReply> {
  return request<Account.v1.IResultReply>({
    url: '/account/logout',
    method: 'post',
    data: data
  });
}

/**
 * SendSms
 * @param data 请求参数 (SmsRequest)
 * @returns 响应结果 (SmsReply.IData)
 */
export function sendSms(data: Account.v1.ISmsRequest): Promise<Account.v1.SmsReply.IData> {
  return request<Account.v1.SmsReply.IData>({
    url: '/account/sms/send',
    method: 'post',
    data: data
  });
}

/**
 * CheckToken
 * @param data 请求参数 (CheckTokenRequest)
 * @returns 响应结果 (CheckTokenReply.IData)
 */
export function checkToken(data: Account.v1.ICheckTokenRequest): Promise<Account.v1.CheckTokenReply.IData> {
  return request<Account.v1.CheckTokenReply.IData>({
    url: '/account/check-token',
    method: 'post',
    data: data
  });
}

/**
 * RenewToken
 * @param data 请求参数 (EmptyRequest)
 * @returns 响应结果 (CheckTokenReply.IData)
 */
export function renewToken(data: Account.v1.IEmptyRequest): Promise<Account.v1.CheckTokenReply.IData> {
  return request<Account.v1.CheckTokenReply.IData>({
    url: '/account/renew-token',
    method: 'post',
    data: data
  });
}

/**
 * GetAccountApp
 * @param data 请求参数 (EmptyRequest)
 * @returns 响应结果 (AccountAppReply.IData)
 */
export function getAccountApp(data: Account.v1.IEmptyRequest): Promise<Account.v1.AccountAppReply.IData> {
  return request<Account.v1.AccountAppReply.IData>({
    url: '/account/app/get',
    method: 'post',
    data: data
  });
}

/**
 * TrialApp
 * @param data 请求参数 (TrialAppRequest)
 * @returns 响应结果 (IResultReply)
 */
export function trialApp(data: Account.v1.ITrialAppRequest): Promise<Account.v1.IResultReply> {
  return request<Account.v1.IResultReply>({
    url: '/account/app/trial',
    method: 'post',
    data: data
  });
}

/**
 * GetAccountRecentApp
 * @param data 请求参数 (EmptyRequest)
 * @returns 响应结果 (RecentAppReply.IData)
 */
export function getAccountRecentApp(data: Account.v1.IEmptyRequest): Promise<Account.v1.RecentAppReply.IData> {
  return request<Account.v1.RecentAppReply.IData>({
    url: '/account/app/recent/get',
    method: 'post',
    data: data
  });
}

/**
 * SaveAccountRecentApp
 * @param data 请求参数 (RecentAppSaveRequest)
 * @returns 响应结果 (IResultReply)
 */
export function saveAccountRecentApp(data: Account.v1.IRecentAppSaveRequest): Promise<Account.v1.IResultReply> {
  return request<Account.v1.IResultReply>({
    url: '/account/app/recent/save',
    method: 'post',
    data: data
  });
}

/**
 * GetConfig
 * @param data 请求参数 (EmptyRequest)
 * @returns 响应结果 (ConfigReply.IData)
 */
export function getConfig(data: Account.v1.IEmptyRequest): Promise<Account.v1.ConfigReply.IData> {
  return request<Account.v1.ConfigReply.IData>({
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
export function getResInfo(data: Account.v1.IResInfoRequest): Promise<Account.v1.ResInfoReply.IData> {
  return request<Account.v1.ResInfoReply.IData>({
    url: '/config/get-res',
    method: 'post',
    data: data
  });
}

/**
 * UpdateAccountProfile
 * @param data 请求参数 (AccountProfileRequest)
 * @returns 响应结果 (IResultReply)
 */
export function updateAccountProfile(data: Account.v1.IAccountProfileRequest): Promise<Account.v1.IResultReply> {
  return request<Account.v1.IResultReply>({
    url: '/account/profile/set',
    method: 'post',
    data: data
  });
}

/**
 * CreateUser
 * @param data 请求参数 (CreateUserRequest)
 * @returns 响应结果 (CreateUserReply.IData)
 */
export function createUser(data: Account.v1.ICreateUserRequest): Promise<Account.v1.CreateUserReply.IData> {
  return request<Account.v1.CreateUserReply.IData>({
    url: '/account/user/create',
    method: 'post',
    data: data
  });
}

/**
 * UpdateUser
 * @param data 请求参数 (UpdateUserRequest)
 * @returns 响应结果 (IResultReply)
 */
export function updateUser(data: Account.v1.IUpdateUserRequest): Promise<Account.v1.IResultReply> {
  return request<Account.v1.IResultReply>({
    url: '/account/user/update',
    method: 'post',
    data: data
  });
}

/**
 * DelUser
 * @param data 请求参数 (DelUserRequest)
 * @returns 响应结果 (IResultReply)
 */
export function delUser(data: Account.v1.IDelUserRequest): Promise<Account.v1.IResultReply> {
  return request<Account.v1.IResultReply>({
    url: '/account/user/del',
    method: 'post',
    data: data
  });
}

/**
 * UserList
 * @param data 请求参数 (EmptyRequest)
 * @returns 响应结果 (UserListReply.IData)
 */
export function userList(data: Account.v1.IEmptyRequest): Promise<Account.v1.UserListReply.IData> {
  return request<Account.v1.UserListReply.IData>({
    url: '/account/user/list',
    method: 'post',
    data: data
  });
}

/**
 * GetUserInfo
 * @param data 请求参数 (UserInfoRequest)
 * @returns 响应结果 (UserInfoReply.IData)
 */
export function getUserInfo(data: Account.v1.IUserInfoRequest): Promise<Account.v1.UserInfoReply.IData> {
  return request<Account.v1.UserInfoReply.IData>({
    url: '/user/info/get',
    method: 'post',
    data: data
  });
}

/**
 * UpsertUserScore
 * @param data 请求参数 (ScoreUpsertRequest)
 * @returns 响应结果 (IResultReply)
 */
export function upsertUserScore(data: Account.v1.IScoreUpsertRequest): Promise<Account.v1.IResultReply> {
  return request<Account.v1.IResultReply>({
    url: '/user/score/upsert',
    method: 'post',
    data: data
  });
}

/**
 * GetUserScore
 * @param data 请求参数 (ScoreRequest)
 * @returns 响应结果 (ScoreReply.IData)
 */
export function getUserScore(data: Account.v1.IScoreRequest): Promise<Account.v1.ScoreReply.IData> {
  return request<Account.v1.ScoreReply.IData>({
    url: '/user/score/get',
    method: 'post',
    data: data
  });
}

/**
 * GetGameRank
 * @param data 请求参数 (GameRankRequest)
 * @returns 响应结果 (GameRankReply.IData)
 */
export function getGameRank(data: Account.v1.IGameRankRequest): Promise<Account.v1.GameRankReply.IData> {
  return request<Account.v1.GameRankReply.IData>({
    url: '/user/rank/get',
    method: 'post',
    data: data
  });
}

/**
 * AddUserVal
 * @param data 请求参数 (ValueUpdateRequest)
 * @returns 响应结果 (IResultReply)
 */
export function addUserVal(data: Account.v1.IValueUpdateRequest): Promise<Account.v1.IResultReply> {
  return request<Account.v1.IResultReply>({
    url: '/user/val/add',
    method: 'post',
    data: data
  });
}

/**
 * GetUserVal
 * @param data 请求参数 (ValueRequest)
 * @returns 响应结果 (ValueReply.IData)
 */
export function getUserVal(data: Account.v1.IValueRequest): Promise<Account.v1.ValueReply.IData> {
  return request<Account.v1.ValueReply.IData>({
    url: '/user/val/get',
    method: 'post',
    data: data
  });
}

/**
 * SetUserGameSave
 * @param data 请求参数 (UserGameSaveRequest)
 * @returns 响应结果 (IResultReply)
 */
export function setUserGameSave(data: Account.v1.IUserGameSaveRequest): Promise<Account.v1.IResultReply> {
  return request<Account.v1.IResultReply>({
    url: '/user/game/save',
    method: 'post',
    data: data
  });
}

/**
 * GetUserGameSave
 * @param data 请求参数 (UserGameRequest)
 * @returns 响应结果 (GameSaveReply.IData)
 */
export function getUserGameSave(data: Account.v1.IUserGameRequest): Promise<Account.v1.GameSaveReply.IData> {
  return request<Account.v1.GameSaveReply.IData>({
    url: '/user/game/get',
    method: 'post',
    data: data
  });
}

