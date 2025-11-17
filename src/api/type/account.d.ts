import * as $protobuf from "protobufjs";
import Long from "long";
/** Namespace account. */
export namespace Account {

    /** Namespace v1. */
    namespace v1 {

        /** SmsBusinessType enum. */
        enum SmsBusinessType {
            SMS_BUSINESS_TYPE_NONE = 0,
            SMS_BUSINESS_TYPE_LOGIN = 1,
            SMS_BUSINESS_TYPE_BIND_PHONE = 2,
            SMS_BUSINESS_TYPE_CHANGE_PHONE = 3
        }

        /** AcctBindType enum. */
        enum AcctBindType {
            BIND_NONE = 0,
            BIND_DEVICE = 1,
            BIND_PHONE = 2,
            BIND_WX = 3
        }

        /** QRCodeType enum. */
        enum QRCodeType {
            QRTYPE_NONE = 0,
            WEBSITE_LOGIN = 1
        }

        /** Properties of a DeviceAuth. */
        interface IDeviceAuth {

            /** DeviceAuth sn */
            sn?: (string|null);

            /** DeviceAuth model */
            model?: (string|null);

            /** DeviceAuth os_version */
            os_version?: (string|null);

            /** DeviceAuth nonce */
            nonce?: (string|null);

            /** DeviceAuth timestamp */
            timestamp?: (number|Long|null);

            /** DeviceAuth signature */
            signature?: (string|null);
        }

        /** Represents a DeviceAuth. */
        class DeviceAuth implements IDeviceAuth {

            /**
             * Constructs a new DeviceAuth.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IDeviceAuth);

            /** DeviceAuth sn. */
            public sn: string;

            /** DeviceAuth model. */
            public model: string;

            /** DeviceAuth os_version. */
            public os_version: string;

            /** DeviceAuth nonce. */
            public nonce: string;

            /** DeviceAuth timestamp. */
            public timestamp: (number|Long);

            /** DeviceAuth signature. */
            public signature: string;

            /**
             * Creates a new DeviceAuth instance using the specified properties.
             * @param [properties] Properties to set
             * @returns DeviceAuth instance
             */
            public static create(properties?: account.v1.IDeviceAuth): account.v1.DeviceAuth;

            /**
             * Encodes the specified DeviceAuth message. Does not implicitly {@link account.v1.DeviceAuth.verify|verify} messages.
             * @param message DeviceAuth message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IDeviceAuth, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified DeviceAuth message, length delimited. Does not implicitly {@link account.v1.DeviceAuth.verify|verify} messages.
             * @param message DeviceAuth message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IDeviceAuth, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a DeviceAuth message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns DeviceAuth
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.DeviceAuth;

            /**
             * Decodes a DeviceAuth message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns DeviceAuth
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.DeviceAuth;

            /**
             * Verifies a DeviceAuth message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a DeviceAuth message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns DeviceAuth
             */
            public static fromObject(object: { [k: string]: any }): account.v1.DeviceAuth;

            /**
             * Creates a plain object from a DeviceAuth message. Also converts values to other types if specified.
             * @param message DeviceAuth
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.DeviceAuth, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this DeviceAuth to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for DeviceAuth
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Represents an Account */
        class Account extends $protobuf.rpc.Service {

            /**
             * Constructs a new Account service.
             * @param rpcImpl RPC implementation
             * @param [requestDelimited=false] Whether requests are length-delimited
             * @param [responseDelimited=false] Whether responses are length-delimited
             */
            constructor(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean);

            /**
             * Creates new Account service using the specified rpc implementation.
             * @param rpcImpl RPC implementation
             * @param [requestDelimited=false] Whether requests are length-delimited
             * @param [responseDelimited=false] Whether responses are length-delimited
             * @returns RPC service. Useful where requests and/or responses are streamed.
             */
            public static create(rpcImpl: $protobuf.RPCImpl, requestDelimited?: boolean, responseDelimited?: boolean): Account;

            /**
             * Calls LoginPhone.
             * @param request PhoneLoginRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and LoginReply
             */
            public loginPhone(request: account.v1.IPhoneLoginRequest, callback: account.v1.Account.LoginPhoneCallback): void;

            /**
             * Calls LoginPhone.
             * @param request PhoneLoginRequest message or plain object
             * @returns Promise
             */
            public loginPhone(request: account.v1.IPhoneLoginRequest): Promise<account.v1.LoginReply>;

            /**
             * Calls GetWxQRSign.
             * @param request WxQRSignRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and SignReply
             */
            public getWxQRSign(request: account.v1.IWxQRSignRequest, callback: account.v1.Account.GetWxQRSignCallback): void;

            /**
             * Calls GetWxQRSign.
             * @param request WxQRSignRequest message or plain object
             * @returns Promise
             */
            public getWxQRSign(request: account.v1.IWxQRSignRequest): Promise<account.v1.SignReply>;

            /**
             * Calls GetWxQRPCState.
             * @param request WxQRPCRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and StateReply
             */
            public getWxQRPCState(request: account.v1.IWxQRPCRequest, callback: account.v1.Account.GetWxQRPCStateCallback): void;

            /**
             * Calls GetWxQRPCState.
             * @param request WxQRPCRequest message or plain object
             * @returns Promise
             */
            public getWxQRPCState(request: account.v1.IWxQRPCRequest): Promise<account.v1.StateReply>;

            /**
             * Calls LoginWxQRCode.
             * @param request WxQRCodeRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and LoginReply
             */
            public loginWxQRCode(request: account.v1.IWxQRCodeRequest, callback: account.v1.Account.LoginWxQRCodeCallback): void;

            /**
             * Calls LoginWxQRCode.
             * @param request WxQRCodeRequest message or plain object
             * @returns Promise
             */
            public loginWxQRCode(request: account.v1.IWxQRCodeRequest): Promise<account.v1.LoginReply>;

            /**
             * Calls GenerateQRCodeSession.
             * @param request QRCodeSessionRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and QRCodeSessionReply
             */
            public generateQRCodeSession(request: account.v1.IQRCodeSessionRequest, callback: account.v1.Account.GenerateQRCodeSessionCallback): void;

            /**
             * Calls GenerateQRCodeSession.
             * @param request QRCodeSessionRequest message or plain object
             * @returns Promise
             */
            public generateQRCodeSession(request: account.v1.IQRCodeSessionRequest): Promise<account.v1.QRCodeSessionReply>;

            /**
             * Calls SubmitLoginSessionData.
             * @param request SubmitLoginSessionRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and ResultReply
             */
            public submitLoginSessionData(request: account.v1.ISubmitLoginSessionRequest, callback: account.v1.Account.SubmitLoginSessionDataCallback): void;

            /**
             * Calls SubmitLoginSessionData.
             * @param request SubmitLoginSessionRequest message or plain object
             * @returns Promise
             */
            public submitLoginSessionData(request: account.v1.ISubmitLoginSessionRequest): Promise<account.v1.ResultReply>;

            /**
             * Calls QueryLoginSessionResult.
             * @param request QueryLoginSessionRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and LoginReply
             */
            public queryLoginSessionResult(request: account.v1.IQueryLoginSessionRequest, callback: account.v1.Account.QueryLoginSessionResultCallback): void;

            /**
             * Calls QueryLoginSessionResult.
             * @param request QueryLoginSessionRequest message or plain object
             * @returns Promise
             */
            public queryLoginSessionResult(request: account.v1.IQueryLoginSessionRequest): Promise<account.v1.LoginReply>;

            /**
             * Calls LoginDevice.
             * @param request DeviceAuth message or plain object
             * @param callback Node-style callback called with the error, if any, and LoginReply
             */
            public loginDevice(request: account.v1.IDeviceAuth, callback: account.v1.Account.LoginDeviceCallback): void;

            /**
             * Calls LoginDevice.
             * @param request DeviceAuth message or plain object
             * @returns Promise
             */
            public loginDevice(request: account.v1.IDeviceAuth): Promise<account.v1.LoginReply>;

            /**
             * Calls Bind.
             * @param request BindRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and ResultReply
             */
            public bind(request: account.v1.IBindRequest, callback: account.v1.Account.BindCallback): void;

            /**
             * Calls Bind.
             * @param request BindRequest message or plain object
             * @returns Promise
             */
            public bind(request: account.v1.IBindRequest): Promise<account.v1.ResultReply>;

            /**
             * Calls Unbind.
             * @param request BindRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and ResultReply
             */
            public unbind(request: account.v1.IBindRequest, callback: account.v1.Account.UnbindCallback): void;

            /**
             * Calls Unbind.
             * @param request BindRequest message or plain object
             * @returns Promise
             */
            public unbind(request: account.v1.IBindRequest): Promise<account.v1.ResultReply>;

            /**
             * Calls Logout.
             * @param request EmptyRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and ResultReply
             */
            public logout(request: account.v1.IEmptyRequest, callback: account.v1.Account.LogoutCallback): void;

            /**
             * Calls Logout.
             * @param request EmptyRequest message or plain object
             * @returns Promise
             */
            public logout(request: account.v1.IEmptyRequest): Promise<account.v1.ResultReply>;

            /**
             * Calls SendSms.
             * @param request SmsRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and SmsReply
             */
            public sendSms(request: account.v1.ISmsRequest, callback: account.v1.Account.SendSmsCallback): void;

            /**
             * Calls SendSms.
             * @param request SmsRequest message or plain object
             * @returns Promise
             */
            public sendSms(request: account.v1.ISmsRequest): Promise<account.v1.SmsReply>;

            /**
             * Calls CheckToken.
             * @param request CheckTokenRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and CheckTokenReply
             */
            public checkToken(request: account.v1.ICheckTokenRequest, callback: account.v1.Account.CheckTokenCallback): void;

            /**
             * Calls CheckToken.
             * @param request CheckTokenRequest message or plain object
             * @returns Promise
             */
            public checkToken(request: account.v1.ICheckTokenRequest): Promise<account.v1.CheckTokenReply>;

            /**
             * Calls RenewToken.
             * @param request EmptyRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and CheckTokenReply
             */
            public renewToken(request: account.v1.IEmptyRequest, callback: account.v1.Account.RenewTokenCallback): void;

            /**
             * Calls RenewToken.
             * @param request EmptyRequest message or plain object
             * @returns Promise
             */
            public renewToken(request: account.v1.IEmptyRequest): Promise<account.v1.CheckTokenReply>;

            /**
             * Calls GetAccountApp.
             * @param request EmptyRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and AccountAppReply
             */
            public getAccountApp(request: account.v1.IEmptyRequest, callback: account.v1.Account.GetAccountAppCallback): void;

            /**
             * Calls GetAccountApp.
             * @param request EmptyRequest message or plain object
             * @returns Promise
             */
            public getAccountApp(request: account.v1.IEmptyRequest): Promise<account.v1.AccountAppReply>;

            /**
             * Calls TrialApp.
             * @param request TrialAppRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and ResultReply
             */
            public trialApp(request: account.v1.ITrialAppRequest, callback: account.v1.Account.TrialAppCallback): void;

            /**
             * Calls TrialApp.
             * @param request TrialAppRequest message or plain object
             * @returns Promise
             */
            public trialApp(request: account.v1.ITrialAppRequest): Promise<account.v1.ResultReply>;

            /**
             * Calls GetAccountRecentApp.
             * @param request EmptyRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and RecentAppReply
             */
            public getAccountRecentApp(request: account.v1.IEmptyRequest, callback: account.v1.Account.GetAccountRecentAppCallback): void;

            /**
             * Calls GetAccountRecentApp.
             * @param request EmptyRequest message or plain object
             * @returns Promise
             */
            public getAccountRecentApp(request: account.v1.IEmptyRequest): Promise<account.v1.RecentAppReply>;

            /**
             * Calls SaveAccountRecentApp.
             * @param request RecentAppSaveRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and ResultReply
             */
            public saveAccountRecentApp(request: account.v1.IRecentAppSaveRequest, callback: account.v1.Account.SaveAccountRecentAppCallback): void;

            /**
             * Calls SaveAccountRecentApp.
             * @param request RecentAppSaveRequest message or plain object
             * @returns Promise
             */
            public saveAccountRecentApp(request: account.v1.IRecentAppSaveRequest): Promise<account.v1.ResultReply>;

            /**
             * Calls GetConfig.
             * @param request EmptyRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and ConfigReply
             */
            public getConfig(request: account.v1.IEmptyRequest, callback: account.v1.Account.GetConfigCallback): void;

            /**
             * Calls GetConfig.
             * @param request EmptyRequest message or plain object
             * @returns Promise
             */
            public getConfig(request: account.v1.IEmptyRequest): Promise<account.v1.ConfigReply>;

            /**
             * Calls GetResInfo.
             * @param request ResInfoRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and ResInfoReply
             */
            public getResInfo(request: account.v1.IResInfoRequest, callback: account.v1.Account.GetResInfoCallback): void;

            /**
             * Calls GetResInfo.
             * @param request ResInfoRequest message or plain object
             * @returns Promise
             */
            public getResInfo(request: account.v1.IResInfoRequest): Promise<account.v1.ResInfoReply>;

            /**
             * Calls UpdateAccountProfile.
             * @param request AccountProfileRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and ResultReply
             */
            public updateAccountProfile(request: account.v1.IAccountProfileRequest, callback: account.v1.Account.UpdateAccountProfileCallback): void;

            /**
             * Calls UpdateAccountProfile.
             * @param request AccountProfileRequest message or plain object
             * @returns Promise
             */
            public updateAccountProfile(request: account.v1.IAccountProfileRequest): Promise<account.v1.ResultReply>;

            /**
             * Calls CreateUser.
             * @param request CreateUserRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and CreateUserReply
             */
            public createUser(request: account.v1.ICreateUserRequest, callback: account.v1.Account.CreateUserCallback): void;

            /**
             * Calls CreateUser.
             * @param request CreateUserRequest message or plain object
             * @returns Promise
             */
            public createUser(request: account.v1.ICreateUserRequest): Promise<account.v1.CreateUserReply>;

            /**
             * Calls UpdateUser.
             * @param request UpdateUserRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and ResultReply
             */
            public updateUser(request: account.v1.IUpdateUserRequest, callback: account.v1.Account.UpdateUserCallback): void;

            /**
             * Calls UpdateUser.
             * @param request UpdateUserRequest message or plain object
             * @returns Promise
             */
            public updateUser(request: account.v1.IUpdateUserRequest): Promise<account.v1.ResultReply>;

            /**
             * Calls DelUser.
             * @param request DelUserRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and ResultReply
             */
            public delUser(request: account.v1.IDelUserRequest, callback: account.v1.Account.DelUserCallback): void;

            /**
             * Calls DelUser.
             * @param request DelUserRequest message or plain object
             * @returns Promise
             */
            public delUser(request: account.v1.IDelUserRequest): Promise<account.v1.ResultReply>;

            /**
             * Calls UserList.
             * @param request EmptyRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and UserListReply
             */
            public userList(request: account.v1.IEmptyRequest, callback: account.v1.Account.UserListCallback): void;

            /**
             * Calls UserList.
             * @param request EmptyRequest message or plain object
             * @returns Promise
             */
            public userList(request: account.v1.IEmptyRequest): Promise<account.v1.UserListReply>;

            /**
             * Calls GetUserInfo.
             * @param request UserInfoRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and UserInfoReply
             */
            public getUserInfo(request: account.v1.IUserInfoRequest, callback: account.v1.Account.GetUserInfoCallback): void;

            /**
             * Calls GetUserInfo.
             * @param request UserInfoRequest message or plain object
             * @returns Promise
             */
            public getUserInfo(request: account.v1.IUserInfoRequest): Promise<account.v1.UserInfoReply>;

            /**
             * Calls UpsertUserScore.
             * @param request ScoreUpsertRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and ResultReply
             */
            public upsertUserScore(request: account.v1.IScoreUpsertRequest, callback: account.v1.Account.UpsertUserScoreCallback): void;

            /**
             * Calls UpsertUserScore.
             * @param request ScoreUpsertRequest message or plain object
             * @returns Promise
             */
            public upsertUserScore(request: account.v1.IScoreUpsertRequest): Promise<account.v1.ResultReply>;

            /**
             * Calls GetUserScore.
             * @param request ScoreRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and ScoreReply
             */
            public getUserScore(request: account.v1.IScoreRequest, callback: account.v1.Account.GetUserScoreCallback): void;

            /**
             * Calls GetUserScore.
             * @param request ScoreRequest message or plain object
             * @returns Promise
             */
            public getUserScore(request: account.v1.IScoreRequest): Promise<account.v1.ScoreReply>;

            /**
             * Calls GetGameRank.
             * @param request GameRankRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and GameRankReply
             */
            public getGameRank(request: account.v1.IGameRankRequest, callback: account.v1.Account.GetGameRankCallback): void;

            /**
             * Calls GetGameRank.
             * @param request GameRankRequest message or plain object
             * @returns Promise
             */
            public getGameRank(request: account.v1.IGameRankRequest): Promise<account.v1.GameRankReply>;

            /**
             * Calls AddUserVal.
             * @param request ValueUpdateRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and ResultReply
             */
            public addUserVal(request: account.v1.IValueUpdateRequest, callback: account.v1.Account.AddUserValCallback): void;

            /**
             * Calls AddUserVal.
             * @param request ValueUpdateRequest message or plain object
             * @returns Promise
             */
            public addUserVal(request: account.v1.IValueUpdateRequest): Promise<account.v1.ResultReply>;

            /**
             * Calls GetUserVal.
             * @param request ValueRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and ValueReply
             */
            public getUserVal(request: account.v1.IValueRequest, callback: account.v1.Account.GetUserValCallback): void;

            /**
             * Calls GetUserVal.
             * @param request ValueRequest message or plain object
             * @returns Promise
             */
            public getUserVal(request: account.v1.IValueRequest): Promise<account.v1.ValueReply>;

            /**
             * Calls SetUserGameSave.
             * @param request UserGameSaveRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and ResultReply
             */
            public setUserGameSave(request: account.v1.IUserGameSaveRequest, callback: account.v1.Account.SetUserGameSaveCallback): void;

            /**
             * Calls SetUserGameSave.
             * @param request UserGameSaveRequest message or plain object
             * @returns Promise
             */
            public setUserGameSave(request: account.v1.IUserGameSaveRequest): Promise<account.v1.ResultReply>;

            /**
             * Calls GetUserGameSave.
             * @param request UserGameRequest message or plain object
             * @param callback Node-style callback called with the error, if any, and GameSaveReply
             */
            public getUserGameSave(request: account.v1.IUserGameRequest, callback: account.v1.Account.GetUserGameSaveCallback): void;

            /**
             * Calls GetUserGameSave.
             * @param request UserGameRequest message or plain object
             * @returns Promise
             */
            public getUserGameSave(request: account.v1.IUserGameRequest): Promise<account.v1.GameSaveReply>;
        }

        namespace Account {

            /**
             * Callback as used by {@link account.v1.Account#loginPhone}.
             * @param error Error, if any
             * @param [response] LoginReply
             */
            type LoginPhoneCallback = (error: (Error|null), response?: account.v1.LoginReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#getWxQRSign}.
             * @param error Error, if any
             * @param [response] SignReply
             */
            type GetWxQRSignCallback = (error: (Error|null), response?: account.v1.SignReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#getWxQRPCState}.
             * @param error Error, if any
             * @param [response] StateReply
             */
            type GetWxQRPCStateCallback = (error: (Error|null), response?: account.v1.StateReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#loginWxQRCode}.
             * @param error Error, if any
             * @param [response] LoginReply
             */
            type LoginWxQRCodeCallback = (error: (Error|null), response?: account.v1.LoginReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#generateQRCodeSession}.
             * @param error Error, if any
             * @param [response] QRCodeSessionReply
             */
            type GenerateQRCodeSessionCallback = (error: (Error|null), response?: account.v1.QRCodeSessionReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#submitLoginSessionData}.
             * @param error Error, if any
             * @param [response] ResultReply
             */
            type SubmitLoginSessionDataCallback = (error: (Error|null), response?: account.v1.ResultReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#queryLoginSessionResult}.
             * @param error Error, if any
             * @param [response] LoginReply
             */
            type QueryLoginSessionResultCallback = (error: (Error|null), response?: account.v1.LoginReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#loginDevice}.
             * @param error Error, if any
             * @param [response] LoginReply
             */
            type LoginDeviceCallback = (error: (Error|null), response?: account.v1.LoginReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#bind}.
             * @param error Error, if any
             * @param [response] ResultReply
             */
            type BindCallback = (error: (Error|null), response?: account.v1.ResultReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#unbind}.
             * @param error Error, if any
             * @param [response] ResultReply
             */
            type UnbindCallback = (error: (Error|null), response?: account.v1.ResultReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#logout}.
             * @param error Error, if any
             * @param [response] ResultReply
             */
            type LogoutCallback = (error: (Error|null), response?: account.v1.ResultReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#sendSms}.
             * @param error Error, if any
             * @param [response] SmsReply
             */
            type SendSmsCallback = (error: (Error|null), response?: account.v1.SmsReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#checkToken}.
             * @param error Error, if any
             * @param [response] CheckTokenReply
             */
            type CheckTokenCallback = (error: (Error|null), response?: account.v1.CheckTokenReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#renewToken}.
             * @param error Error, if any
             * @param [response] CheckTokenReply
             */
            type RenewTokenCallback = (error: (Error|null), response?: account.v1.CheckTokenReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#getAccountApp}.
             * @param error Error, if any
             * @param [response] AccountAppReply
             */
            type GetAccountAppCallback = (error: (Error|null), response?: account.v1.AccountAppReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#trialApp}.
             * @param error Error, if any
             * @param [response] ResultReply
             */
            type TrialAppCallback = (error: (Error|null), response?: account.v1.ResultReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#getAccountRecentApp}.
             * @param error Error, if any
             * @param [response] RecentAppReply
             */
            type GetAccountRecentAppCallback = (error: (Error|null), response?: account.v1.RecentAppReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#saveAccountRecentApp}.
             * @param error Error, if any
             * @param [response] ResultReply
             */
            type SaveAccountRecentAppCallback = (error: (Error|null), response?: account.v1.ResultReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#getConfig}.
             * @param error Error, if any
             * @param [response] ConfigReply
             */
            type GetConfigCallback = (error: (Error|null), response?: account.v1.ConfigReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#getResInfo}.
             * @param error Error, if any
             * @param [response] ResInfoReply
             */
            type GetResInfoCallback = (error: (Error|null), response?: account.v1.ResInfoReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#updateAccountProfile}.
             * @param error Error, if any
             * @param [response] ResultReply
             */
            type UpdateAccountProfileCallback = (error: (Error|null), response?: account.v1.ResultReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#createUser}.
             * @param error Error, if any
             * @param [response] CreateUserReply
             */
            type CreateUserCallback = (error: (Error|null), response?: account.v1.CreateUserReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#updateUser}.
             * @param error Error, if any
             * @param [response] ResultReply
             */
            type UpdateUserCallback = (error: (Error|null), response?: account.v1.ResultReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#delUser}.
             * @param error Error, if any
             * @param [response] ResultReply
             */
            type DelUserCallback = (error: (Error|null), response?: account.v1.ResultReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#userList}.
             * @param error Error, if any
             * @param [response] UserListReply
             */
            type UserListCallback = (error: (Error|null), response?: account.v1.UserListReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#getUserInfo}.
             * @param error Error, if any
             * @param [response] UserInfoReply
             */
            type GetUserInfoCallback = (error: (Error|null), response?: account.v1.UserInfoReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#upsertUserScore}.
             * @param error Error, if any
             * @param [response] ResultReply
             */
            type UpsertUserScoreCallback = (error: (Error|null), response?: account.v1.ResultReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#getUserScore}.
             * @param error Error, if any
             * @param [response] ScoreReply
             */
            type GetUserScoreCallback = (error: (Error|null), response?: account.v1.ScoreReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#getGameRank}.
             * @param error Error, if any
             * @param [response] GameRankReply
             */
            type GetGameRankCallback = (error: (Error|null), response?: account.v1.GameRankReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#addUserVal}.
             * @param error Error, if any
             * @param [response] ResultReply
             */
            type AddUserValCallback = (error: (Error|null), response?: account.v1.ResultReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#getUserVal}.
             * @param error Error, if any
             * @param [response] ValueReply
             */
            type GetUserValCallback = (error: (Error|null), response?: account.v1.ValueReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#setUserGameSave}.
             * @param error Error, if any
             * @param [response] ResultReply
             */
            type SetUserGameSaveCallback = (error: (Error|null), response?: account.v1.ResultReply) => void;

            /**
             * Callback as used by {@link account.v1.Account#getUserGameSave}.
             * @param error Error, if any
             * @param [response] GameSaveReply
             */
            type GetUserGameSaveCallback = (error: (Error|null), response?: account.v1.GameSaveReply) => void;
        }

        /** Properties of a QRCodeSessionRequest. */
        interface IQRCodeSessionRequest {

            /** QRCodeSessionRequest device_auth */
            device_auth?: (account.v1.IDeviceAuth|null);

            /** QRCodeSessionRequest type */
            type?: (account.v1.QRCodeType|null);

            /** QRCodeSessionRequest ext_data */
            ext_data?: (string|null);
        }

        /** Represents a QRCodeSessionRequest. */
        class QRCodeSessionRequest implements IQRCodeSessionRequest {

            /**
             * Constructs a new QRCodeSessionRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IQRCodeSessionRequest);

            /** QRCodeSessionRequest device_auth. */
            public device_auth?: (account.v1.IDeviceAuth|null);

            /** QRCodeSessionRequest type. */
            public type: account.v1.QRCodeType;

            /** QRCodeSessionRequest ext_data. */
            public ext_data: string;

            /**
             * Creates a new QRCodeSessionRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns QRCodeSessionRequest instance
             */
            public static create(properties?: account.v1.IQRCodeSessionRequest): account.v1.QRCodeSessionRequest;

            /**
             * Encodes the specified QRCodeSessionRequest message. Does not implicitly {@link account.v1.QRCodeSessionRequest.verify|verify} messages.
             * @param message QRCodeSessionRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IQRCodeSessionRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified QRCodeSessionRequest message, length delimited. Does not implicitly {@link account.v1.QRCodeSessionRequest.verify|verify} messages.
             * @param message QRCodeSessionRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IQRCodeSessionRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a QRCodeSessionRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns QRCodeSessionRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.QRCodeSessionRequest;

            /**
             * Decodes a QRCodeSessionRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns QRCodeSessionRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.QRCodeSessionRequest;

            /**
             * Verifies a QRCodeSessionRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a QRCodeSessionRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns QRCodeSessionRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.QRCodeSessionRequest;

            /**
             * Creates a plain object from a QRCodeSessionRequest message. Also converts values to other types if specified.
             * @param message QRCodeSessionRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.QRCodeSessionRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this QRCodeSessionRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for QRCodeSessionRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a QRCodeSessionReply. */
        interface IQRCodeSessionReply {

            /** QRCodeSessionReply code */
            code?: (number|null);

            /** QRCodeSessionReply reason */
            reason?: (string|null);

            /** QRCodeSessionReply message */
            message?: (string|null);

            /** QRCodeSessionReply data */
            data?: (account.v1.QRCodeSessionReply.IData|null);
        }

        /** Represents a QRCodeSessionReply. */
        class QRCodeSessionReply implements IQRCodeSessionReply {

            /**
             * Constructs a new QRCodeSessionReply.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IQRCodeSessionReply);

            /** QRCodeSessionReply code. */
            public code: number;

            /** QRCodeSessionReply reason. */
            public reason: string;

            /** QRCodeSessionReply message. */
            public message: string;

            /** QRCodeSessionReply data. */
            public data?: (account.v1.QRCodeSessionReply.IData|null);

            /**
             * Creates a new QRCodeSessionReply instance using the specified properties.
             * @param [properties] Properties to set
             * @returns QRCodeSessionReply instance
             */
            public static create(properties?: account.v1.IQRCodeSessionReply): account.v1.QRCodeSessionReply;

            /**
             * Encodes the specified QRCodeSessionReply message. Does not implicitly {@link account.v1.QRCodeSessionReply.verify|verify} messages.
             * @param message QRCodeSessionReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IQRCodeSessionReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified QRCodeSessionReply message, length delimited. Does not implicitly {@link account.v1.QRCodeSessionReply.verify|verify} messages.
             * @param message QRCodeSessionReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IQRCodeSessionReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a QRCodeSessionReply message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns QRCodeSessionReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.QRCodeSessionReply;

            /**
             * Decodes a QRCodeSessionReply message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns QRCodeSessionReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.QRCodeSessionReply;

            /**
             * Verifies a QRCodeSessionReply message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a QRCodeSessionReply message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns QRCodeSessionReply
             */
            public static fromObject(object: { [k: string]: any }): account.v1.QRCodeSessionReply;

            /**
             * Creates a plain object from a QRCodeSessionReply message. Also converts values to other types if specified.
             * @param message QRCodeSessionReply
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.QRCodeSessionReply, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this QRCodeSessionReply to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for QRCodeSessionReply
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace QRCodeSessionReply {

            /** Properties of a Data. */
            interface IData {

                /** Data type */
                type?: (account.v1.QRCodeType|null);

                /** Data code_url */
                code_url?: (string|null);

                /** Data ext_data */
                ext_data?: (string|null);

                /** Data session_id */
                session_id?: (string|null);

                /** Data expire_at */
                expire_at?: (number|null);
            }

            /** Represents a Data. */
            class Data implements IData {

                /**
                 * Constructs a new Data.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: account.v1.QRCodeSessionReply.IData);

                /** Data type. */
                public type: account.v1.QRCodeType;

                /** Data code_url. */
                public code_url: string;

                /** Data ext_data. */
                public ext_data: string;

                /** Data session_id. */
                public session_id: string;

                /** Data expire_at. */
                public expire_at: number;

                /**
                 * Creates a new Data instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Data instance
                 */
                public static create(properties?: account.v1.QRCodeSessionReply.IData): account.v1.QRCodeSessionReply.Data;

                /**
                 * Encodes the specified Data message. Does not implicitly {@link account.v1.QRCodeSessionReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: account.v1.QRCodeSessionReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Data message, length delimited. Does not implicitly {@link account.v1.QRCodeSessionReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: account.v1.QRCodeSessionReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Data message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.QRCodeSessionReply.Data;

                /**
                 * Decodes a Data message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.QRCodeSessionReply.Data;

                /**
                 * Verifies a Data message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Data message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Data
                 */
                public static fromObject(object: { [k: string]: any }): account.v1.QRCodeSessionReply.Data;

                /**
                 * Creates a plain object from a Data message. Also converts values to other types if specified.
                 * @param message Data
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: account.v1.QRCodeSessionReply.Data, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Data to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Data
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a SubmitLoginSessionRequest. */
        interface ISubmitLoginSessionRequest {

            /** SubmitLoginSessionRequest session_id */
            session_id?: (string|null);

            /** SubmitLoginSessionRequest type */
            type?: (account.v1.AcctBindType|null);

            /** SubmitLoginSessionRequest phone */
            phone?: (string|null);

            /** SubmitLoginSessionRequest code */
            code?: (string|null);

            /** SubmitLoginSessionRequest auth_code */
            auth_code?: (string|null);
        }

        /** Represents a SubmitLoginSessionRequest. */
        class SubmitLoginSessionRequest implements ISubmitLoginSessionRequest {

            /**
             * Constructs a new SubmitLoginSessionRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.ISubmitLoginSessionRequest);

            /** SubmitLoginSessionRequest session_id. */
            public session_id: string;

            /** SubmitLoginSessionRequest type. */
            public type: account.v1.AcctBindType;

            /** SubmitLoginSessionRequest phone. */
            public phone: string;

            /** SubmitLoginSessionRequest code. */
            public code: string;

            /** SubmitLoginSessionRequest auth_code. */
            public auth_code: string;

            /**
             * Creates a new SubmitLoginSessionRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns SubmitLoginSessionRequest instance
             */
            public static create(properties?: account.v1.ISubmitLoginSessionRequest): account.v1.SubmitLoginSessionRequest;

            /**
             * Encodes the specified SubmitLoginSessionRequest message. Does not implicitly {@link account.v1.SubmitLoginSessionRequest.verify|verify} messages.
             * @param message SubmitLoginSessionRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.ISubmitLoginSessionRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified SubmitLoginSessionRequest message, length delimited. Does not implicitly {@link account.v1.SubmitLoginSessionRequest.verify|verify} messages.
             * @param message SubmitLoginSessionRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.ISubmitLoginSessionRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a SubmitLoginSessionRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns SubmitLoginSessionRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.SubmitLoginSessionRequest;

            /**
             * Decodes a SubmitLoginSessionRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns SubmitLoginSessionRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.SubmitLoginSessionRequest;

            /**
             * Verifies a SubmitLoginSessionRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a SubmitLoginSessionRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns SubmitLoginSessionRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.SubmitLoginSessionRequest;

            /**
             * Creates a plain object from a SubmitLoginSessionRequest message. Also converts values to other types if specified.
             * @param message SubmitLoginSessionRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.SubmitLoginSessionRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this SubmitLoginSessionRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for SubmitLoginSessionRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a QueryLoginSessionRequest. */
        interface IQueryLoginSessionRequest {

            /** QueryLoginSessionRequest device_auth */
            device_auth?: (account.v1.IDeviceAuth|null);

            /** QueryLoginSessionRequest session_id */
            session_id?: (string|null);
        }

        /** Represents a QueryLoginSessionRequest. */
        class QueryLoginSessionRequest implements IQueryLoginSessionRequest {

            /**
             * Constructs a new QueryLoginSessionRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IQueryLoginSessionRequest);

            /** QueryLoginSessionRequest device_auth. */
            public device_auth?: (account.v1.IDeviceAuth|null);

            /** QueryLoginSessionRequest session_id. */
            public session_id: string;

            /**
             * Creates a new QueryLoginSessionRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns QueryLoginSessionRequest instance
             */
            public static create(properties?: account.v1.IQueryLoginSessionRequest): account.v1.QueryLoginSessionRequest;

            /**
             * Encodes the specified QueryLoginSessionRequest message. Does not implicitly {@link account.v1.QueryLoginSessionRequest.verify|verify} messages.
             * @param message QueryLoginSessionRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IQueryLoginSessionRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified QueryLoginSessionRequest message, length delimited. Does not implicitly {@link account.v1.QueryLoginSessionRequest.verify|verify} messages.
             * @param message QueryLoginSessionRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IQueryLoginSessionRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a QueryLoginSessionRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns QueryLoginSessionRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.QueryLoginSessionRequest;

            /**
             * Decodes a QueryLoginSessionRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns QueryLoginSessionRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.QueryLoginSessionRequest;

            /**
             * Verifies a QueryLoginSessionRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a QueryLoginSessionRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns QueryLoginSessionRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.QueryLoginSessionRequest;

            /**
             * Creates a plain object from a QueryLoginSessionRequest message. Also converts values to other types if specified.
             * @param message QueryLoginSessionRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.QueryLoginSessionRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this QueryLoginSessionRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for QueryLoginSessionRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a PhoneLoginRequest. */
        interface IPhoneLoginRequest {

            /** PhoneLoginRequest device_auth */
            device_auth?: (account.v1.IDeviceAuth|null);

            /** PhoneLoginRequest phone */
            phone?: (string|null);

            /** PhoneLoginRequest code */
            code?: (string|null);
        }

        /** Represents a PhoneLoginRequest. */
        class PhoneLoginRequest implements IPhoneLoginRequest {

            /**
             * Constructs a new PhoneLoginRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IPhoneLoginRequest);

            /** PhoneLoginRequest device_auth. */
            public device_auth?: (account.v1.IDeviceAuth|null);

            /** PhoneLoginRequest phone. */
            public phone: string;

            /** PhoneLoginRequest code. */
            public code: string;

            /**
             * Creates a new PhoneLoginRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns PhoneLoginRequest instance
             */
            public static create(properties?: account.v1.IPhoneLoginRequest): account.v1.PhoneLoginRequest;

            /**
             * Encodes the specified PhoneLoginRequest message. Does not implicitly {@link account.v1.PhoneLoginRequest.verify|verify} messages.
             * @param message PhoneLoginRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IPhoneLoginRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified PhoneLoginRequest message, length delimited. Does not implicitly {@link account.v1.PhoneLoginRequest.verify|verify} messages.
             * @param message PhoneLoginRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IPhoneLoginRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a PhoneLoginRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns PhoneLoginRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.PhoneLoginRequest;

            /**
             * Decodes a PhoneLoginRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns PhoneLoginRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.PhoneLoginRequest;

            /**
             * Verifies a PhoneLoginRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a PhoneLoginRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns PhoneLoginRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.PhoneLoginRequest;

            /**
             * Creates a plain object from a PhoneLoginRequest message. Also converts values to other types if specified.
             * @param message PhoneLoginRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.PhoneLoginRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this PhoneLoginRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for PhoneLoginRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a LoginReply. */
        interface ILoginReply {

            /** LoginReply code */
            code?: (number|null);

            /** LoginReply reason */
            reason?: (string|null);

            /** LoginReply message */
            message?: (string|null);

            /** LoginReply data */
            data?: (account.v1.LoginReply.IData|null);
        }

        /** Represents a LoginReply. */
        class LoginReply implements ILoginReply {

            /**
             * Constructs a new LoginReply.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.ILoginReply);

            /** LoginReply code. */
            public code: number;

            /** LoginReply reason. */
            public reason: string;

            /** LoginReply message. */
            public message: string;

            /** LoginReply data. */
            public data?: (account.v1.LoginReply.IData|null);

            /**
             * Creates a new LoginReply instance using the specified properties.
             * @param [properties] Properties to set
             * @returns LoginReply instance
             */
            public static create(properties?: account.v1.ILoginReply): account.v1.LoginReply;

            /**
             * Encodes the specified LoginReply message. Does not implicitly {@link account.v1.LoginReply.verify|verify} messages.
             * @param message LoginReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.ILoginReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified LoginReply message, length delimited. Does not implicitly {@link account.v1.LoginReply.verify|verify} messages.
             * @param message LoginReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.ILoginReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a LoginReply message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns LoginReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.LoginReply;

            /**
             * Decodes a LoginReply message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns LoginReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.LoginReply;

            /**
             * Verifies a LoginReply message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a LoginReply message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns LoginReply
             */
            public static fromObject(object: { [k: string]: any }): account.v1.LoginReply;

            /**
             * Creates a plain object from a LoginReply message. Also converts values to other types if specified.
             * @param message LoginReply
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.LoginReply, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this LoginReply to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for LoginReply
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace LoginReply {

            /** Properties of a Data. */
            interface IData {

                /** Data account_id */
                account_id?: (number|Long|null);

                /** Data username */
                username?: (string|null);

                /** Data nickname */
                nickname?: (string|null);

                /** Data avatar */
                avatar?: (string|null);

                /** Data gender */
                gender?: (number|null);

                /** Data birthday */
                birthday?: (string|null);

                /** Data intro */
                intro?: (string|null);

                /** Data token */
                token?: (string|null);
            }

            /** Represents a Data. */
            class Data implements IData {

                /**
                 * Constructs a new Data.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: account.v1.LoginReply.IData);

                /** Data account_id. */
                public account_id: (number|Long);

                /** Data username. */
                public username: string;

                /** Data nickname. */
                public nickname: string;

                /** Data avatar. */
                public avatar: string;

                /** Data gender. */
                public gender: number;

                /** Data birthday. */
                public birthday: string;

                /** Data intro. */
                public intro: string;

                /** Data token. */
                public token: string;

                /**
                 * Creates a new Data instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Data instance
                 */
                public static create(properties?: account.v1.LoginReply.IData): account.v1.LoginReply.Data;

                /**
                 * Encodes the specified Data message. Does not implicitly {@link account.v1.LoginReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: account.v1.LoginReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Data message, length delimited. Does not implicitly {@link account.v1.LoginReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: account.v1.LoginReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Data message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.LoginReply.Data;

                /**
                 * Decodes a Data message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.LoginReply.Data;

                /**
                 * Verifies a Data message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Data message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Data
                 */
                public static fromObject(object: { [k: string]: any }): account.v1.LoginReply.Data;

                /**
                 * Creates a plain object from a Data message. Also converts values to other types if specified.
                 * @param message Data
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: account.v1.LoginReply.Data, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Data to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Data
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a User. */
        interface IUser {

            /** User user_id */
            user_id?: (number|Long|null);

            /** User nickname */
            nickname?: (string|null);

            /** User avatar */
            avatar?: (string|null);

            /** User feature */
            feature?: (Uint8Array|null);
        }

        /** Represents a User. */
        class User implements IUser {

            /**
             * Constructs a new User.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IUser);

            /** User user_id. */
            public user_id: (number|Long);

            /** User nickname. */
            public nickname: string;

            /** User avatar. */
            public avatar: string;

            /** User feature. */
            public feature: Uint8Array;

            /**
             * Creates a new User instance using the specified properties.
             * @param [properties] Properties to set
             * @returns User instance
             */
            public static create(properties?: account.v1.IUser): account.v1.User;

            /**
             * Encodes the specified User message. Does not implicitly {@link account.v1.User.verify|verify} messages.
             * @param message User message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IUser, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified User message, length delimited. Does not implicitly {@link account.v1.User.verify|verify} messages.
             * @param message User message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IUser, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a User message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns User
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.User;

            /**
             * Decodes a User message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns User
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.User;

            /**
             * Verifies a User message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a User message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns User
             */
            public static fromObject(object: { [k: string]: any }): account.v1.User;

            /**
             * Creates a plain object from a User message. Also converts values to other types if specified.
             * @param message User
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.User, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this User to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for User
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a WxQRSignRequest. */
        interface IWxQRSignRequest {

            /** WxQRSignRequest device_auth */
            device_auth?: (account.v1.IDeviceAuth|null);

            /** WxQRSignRequest app_id */
            app_id?: (string|null);

            /** WxQRSignRequest noncestr */
            noncestr?: (string|null);

            /** WxQRSignRequest timestamp */
            timestamp?: (string|null);
        }

        /** Represents a WxQRSignRequest. */
        class WxQRSignRequest implements IWxQRSignRequest {

            /**
             * Constructs a new WxQRSignRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IWxQRSignRequest);

            /** WxQRSignRequest device_auth. */
            public device_auth?: (account.v1.IDeviceAuth|null);

            /** WxQRSignRequest app_id. */
            public app_id: string;

            /** WxQRSignRequest noncestr. */
            public noncestr: string;

            /** WxQRSignRequest timestamp. */
            public timestamp: string;

            /**
             * Creates a new WxQRSignRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns WxQRSignRequest instance
             */
            public static create(properties?: account.v1.IWxQRSignRequest): account.v1.WxQRSignRequest;

            /**
             * Encodes the specified WxQRSignRequest message. Does not implicitly {@link account.v1.WxQRSignRequest.verify|verify} messages.
             * @param message WxQRSignRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IWxQRSignRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified WxQRSignRequest message, length delimited. Does not implicitly {@link account.v1.WxQRSignRequest.verify|verify} messages.
             * @param message WxQRSignRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IWxQRSignRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a WxQRSignRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns WxQRSignRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.WxQRSignRequest;

            /**
             * Decodes a WxQRSignRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns WxQRSignRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.WxQRSignRequest;

            /**
             * Verifies a WxQRSignRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a WxQRSignRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns WxQRSignRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.WxQRSignRequest;

            /**
             * Creates a plain object from a WxQRSignRequest message. Also converts values to other types if specified.
             * @param message WxQRSignRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.WxQRSignRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this WxQRSignRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for WxQRSignRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a SignReply. */
        interface ISignReply {

            /** SignReply code */
            code?: (number|null);

            /** SignReply reason */
            reason?: (string|null);

            /** SignReply message */
            message?: (string|null);

            /** SignReply data */
            data?: (account.v1.SignReply.IData|null);
        }

        /** Represents a SignReply. */
        class SignReply implements ISignReply {

            /**
             * Constructs a new SignReply.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.ISignReply);

            /** SignReply code. */
            public code: number;

            /** SignReply reason. */
            public reason: string;

            /** SignReply message. */
            public message: string;

            /** SignReply data. */
            public data?: (account.v1.SignReply.IData|null);

            /**
             * Creates a new SignReply instance using the specified properties.
             * @param [properties] Properties to set
             * @returns SignReply instance
             */
            public static create(properties?: account.v1.ISignReply): account.v1.SignReply;

            /**
             * Encodes the specified SignReply message. Does not implicitly {@link account.v1.SignReply.verify|verify} messages.
             * @param message SignReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.ISignReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified SignReply message, length delimited. Does not implicitly {@link account.v1.SignReply.verify|verify} messages.
             * @param message SignReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.ISignReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a SignReply message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns SignReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.SignReply;

            /**
             * Decodes a SignReply message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns SignReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.SignReply;

            /**
             * Verifies a SignReply message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a SignReply message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns SignReply
             */
            public static fromObject(object: { [k: string]: any }): account.v1.SignReply;

            /**
             * Creates a plain object from a SignReply message. Also converts values to other types if specified.
             * @param message SignReply
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.SignReply, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this SignReply to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for SignReply
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace SignReply {

            /** Properties of a Data. */
            interface IData {

                /** Data sign */
                sign?: (string|null);
            }

            /** Represents a Data. */
            class Data implements IData {

                /**
                 * Constructs a new Data.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: account.v1.SignReply.IData);

                /** Data sign. */
                public sign: string;

                /**
                 * Creates a new Data instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Data instance
                 */
                public static create(properties?: account.v1.SignReply.IData): account.v1.SignReply.Data;

                /**
                 * Encodes the specified Data message. Does not implicitly {@link account.v1.SignReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: account.v1.SignReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Data message, length delimited. Does not implicitly {@link account.v1.SignReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: account.v1.SignReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Data message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.SignReply.Data;

                /**
                 * Decodes a Data message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.SignReply.Data;

                /**
                 * Verifies a Data message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Data message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Data
                 */
                public static fromObject(object: { [k: string]: any }): account.v1.SignReply.Data;

                /**
                 * Creates a plain object from a Data message. Also converts values to other types if specified.
                 * @param message Data
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: account.v1.SignReply.Data, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Data to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Data
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a WxQRCodeRequest. */
        interface IWxQRCodeRequest {

            /** WxQRCodeRequest device_auth */
            device_auth?: (account.v1.IDeviceAuth|null);

            /** WxQRCodeRequest code */
            code?: (string|null);

            /** WxQRCodeRequest is_pc */
            is_pc?: (number|null);

            /** WxQRCodeRequest state */
            state?: (string|null);
        }

        /** Represents a WxQRCodeRequest. */
        class WxQRCodeRequest implements IWxQRCodeRequest {

            /**
             * Constructs a new WxQRCodeRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IWxQRCodeRequest);

            /** WxQRCodeRequest device_auth. */
            public device_auth?: (account.v1.IDeviceAuth|null);

            /** WxQRCodeRequest code. */
            public code: string;

            /** WxQRCodeRequest is_pc. */
            public is_pc: number;

            /** WxQRCodeRequest state. */
            public state: string;

            /**
             * Creates a new WxQRCodeRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns WxQRCodeRequest instance
             */
            public static create(properties?: account.v1.IWxQRCodeRequest): account.v1.WxQRCodeRequest;

            /**
             * Encodes the specified WxQRCodeRequest message. Does not implicitly {@link account.v1.WxQRCodeRequest.verify|verify} messages.
             * @param message WxQRCodeRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IWxQRCodeRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified WxQRCodeRequest message, length delimited. Does not implicitly {@link account.v1.WxQRCodeRequest.verify|verify} messages.
             * @param message WxQRCodeRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IWxQRCodeRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a WxQRCodeRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns WxQRCodeRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.WxQRCodeRequest;

            /**
             * Decodes a WxQRCodeRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns WxQRCodeRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.WxQRCodeRequest;

            /**
             * Verifies a WxQRCodeRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a WxQRCodeRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns WxQRCodeRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.WxQRCodeRequest;

            /**
             * Creates a plain object from a WxQRCodeRequest message. Also converts values to other types if specified.
             * @param message WxQRCodeRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.WxQRCodeRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this WxQRCodeRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for WxQRCodeRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a WxQRPCRequest. */
        interface IWxQRPCRequest {

            /** WxQRPCRequest device_auth */
            device_auth?: (account.v1.IDeviceAuth|null);
        }

        /** Represents a WxQRPCRequest. */
        class WxQRPCRequest implements IWxQRPCRequest {

            /**
             * Constructs a new WxQRPCRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IWxQRPCRequest);

            /** WxQRPCRequest device_auth. */
            public device_auth?: (account.v1.IDeviceAuth|null);

            /**
             * Creates a new WxQRPCRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns WxQRPCRequest instance
             */
            public static create(properties?: account.v1.IWxQRPCRequest): account.v1.WxQRPCRequest;

            /**
             * Encodes the specified WxQRPCRequest message. Does not implicitly {@link account.v1.WxQRPCRequest.verify|verify} messages.
             * @param message WxQRPCRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IWxQRPCRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified WxQRPCRequest message, length delimited. Does not implicitly {@link account.v1.WxQRPCRequest.verify|verify} messages.
             * @param message WxQRPCRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IWxQRPCRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a WxQRPCRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns WxQRPCRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.WxQRPCRequest;

            /**
             * Decodes a WxQRPCRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns WxQRPCRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.WxQRPCRequest;

            /**
             * Verifies a WxQRPCRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a WxQRPCRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns WxQRPCRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.WxQRPCRequest;

            /**
             * Creates a plain object from a WxQRPCRequest message. Also converts values to other types if specified.
             * @param message WxQRPCRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.WxQRPCRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this WxQRPCRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for WxQRPCRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a StateReply. */
        interface IStateReply {

            /** StateReply code */
            code?: (number|null);

            /** StateReply reason */
            reason?: (string|null);

            /** StateReply message */
            message?: (string|null);

            /** StateReply data */
            data?: (account.v1.StateReply.IData|null);
        }

        /** Represents a StateReply. */
        class StateReply implements IStateReply {

            /**
             * Constructs a new StateReply.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IStateReply);

            /** StateReply code. */
            public code: number;

            /** StateReply reason. */
            public reason: string;

            /** StateReply message. */
            public message: string;

            /** StateReply data. */
            public data?: (account.v1.StateReply.IData|null);

            /**
             * Creates a new StateReply instance using the specified properties.
             * @param [properties] Properties to set
             * @returns StateReply instance
             */
            public static create(properties?: account.v1.IStateReply): account.v1.StateReply;

            /**
             * Encodes the specified StateReply message. Does not implicitly {@link account.v1.StateReply.verify|verify} messages.
             * @param message StateReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IStateReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified StateReply message, length delimited. Does not implicitly {@link account.v1.StateReply.verify|verify} messages.
             * @param message StateReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IStateReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a StateReply message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns StateReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.StateReply;

            /**
             * Decodes a StateReply message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns StateReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.StateReply;

            /**
             * Verifies a StateReply message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a StateReply message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns StateReply
             */
            public static fromObject(object: { [k: string]: any }): account.v1.StateReply;

            /**
             * Creates a plain object from a StateReply message. Also converts values to other types if specified.
             * @param message StateReply
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.StateReply, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this StateReply to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for StateReply
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace StateReply {

            /** Properties of a Data. */
            interface IData {

                /** Data state */
                state?: (string|null);
            }

            /** Represents a Data. */
            class Data implements IData {

                /**
                 * Constructs a new Data.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: account.v1.StateReply.IData);

                /** Data state. */
                public state: string;

                /**
                 * Creates a new Data instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Data instance
                 */
                public static create(properties?: account.v1.StateReply.IData): account.v1.StateReply.Data;

                /**
                 * Encodes the specified Data message. Does not implicitly {@link account.v1.StateReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: account.v1.StateReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Data message, length delimited. Does not implicitly {@link account.v1.StateReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: account.v1.StateReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Data message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.StateReply.Data;

                /**
                 * Decodes a Data message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.StateReply.Data;

                /**
                 * Verifies a Data message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Data message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Data
                 */
                public static fromObject(object: { [k: string]: any }): account.v1.StateReply.Data;

                /**
                 * Creates a plain object from a Data message. Also converts values to other types if specified.
                 * @param message Data
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: account.v1.StateReply.Data, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Data to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Data
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a BindRequest. */
        interface IBindRequest {

            /** BindRequest bind_type */
            bind_type?: (account.v1.AcctBindType|null);

            /** BindRequest auth_code */
            auth_code?: (string|null);

            /** BindRequest extern */
            extern?: (string|null);

            /** BindRequest phone */
            phone?: (string|null);

            /** BindRequest code */
            code?: (string|null);
        }

        /** Represents a BindRequest. */
        class BindRequest implements IBindRequest {

            /**
             * Constructs a new BindRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IBindRequest);

            /** BindRequest bind_type. */
            public bind_type: account.v1.AcctBindType;

            /** BindRequest auth_code. */
            public auth_code: string;

            /** BindRequest extern. */
            public extern: string;

            /** BindRequest phone. */
            public phone: string;

            /** BindRequest code. */
            public code: string;

            /**
             * Creates a new BindRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns BindRequest instance
             */
            public static create(properties?: account.v1.IBindRequest): account.v1.BindRequest;

            /**
             * Encodes the specified BindRequest message. Does not implicitly {@link account.v1.BindRequest.verify|verify} messages.
             * @param message BindRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IBindRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified BindRequest message, length delimited. Does not implicitly {@link account.v1.BindRequest.verify|verify} messages.
             * @param message BindRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IBindRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a BindRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns BindRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.BindRequest;

            /**
             * Decodes a BindRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns BindRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.BindRequest;

            /**
             * Verifies a BindRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a BindRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns BindRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.BindRequest;

            /**
             * Creates a plain object from a BindRequest message. Also converts values to other types if specified.
             * @param message BindRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.BindRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this BindRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for BindRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an EmptyRequest. */
        interface IEmptyRequest {
        }

        /** Represents an EmptyRequest. */
        class EmptyRequest implements IEmptyRequest {

            /**
             * Constructs a new EmptyRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IEmptyRequest);

            /**
             * Creates a new EmptyRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns EmptyRequest instance
             */
            public static create(properties?: account.v1.IEmptyRequest): account.v1.EmptyRequest;

            /**
             * Encodes the specified EmptyRequest message. Does not implicitly {@link account.v1.EmptyRequest.verify|verify} messages.
             * @param message EmptyRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IEmptyRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified EmptyRequest message, length delimited. Does not implicitly {@link account.v1.EmptyRequest.verify|verify} messages.
             * @param message EmptyRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IEmptyRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an EmptyRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns EmptyRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.EmptyRequest;

            /**
             * Decodes an EmptyRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns EmptyRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.EmptyRequest;

            /**
             * Verifies an EmptyRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an EmptyRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns EmptyRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.EmptyRequest;

            /**
             * Creates a plain object from an EmptyRequest message. Also converts values to other types if specified.
             * @param message EmptyRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.EmptyRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this EmptyRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for EmptyRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ResultReply. */
        interface IResultReply {

            /** ResultReply code */
            code?: (number|null);

            /** ResultReply reason */
            reason?: (string|null);

            /** ResultReply message */
            message?: (string|null);
        }

        /** Represents a ResultReply. */
        class ResultReply implements IResultReply {

            /**
             * Constructs a new ResultReply.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IResultReply);

            /** ResultReply code. */
            public code: number;

            /** ResultReply reason. */
            public reason: string;

            /** ResultReply message. */
            public message: string;

            /**
             * Creates a new ResultReply instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ResultReply instance
             */
            public static create(properties?: account.v1.IResultReply): account.v1.ResultReply;

            /**
             * Encodes the specified ResultReply message. Does not implicitly {@link account.v1.ResultReply.verify|verify} messages.
             * @param message ResultReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IResultReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ResultReply message, length delimited. Does not implicitly {@link account.v1.ResultReply.verify|verify} messages.
             * @param message ResultReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IResultReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ResultReply message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ResultReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.ResultReply;

            /**
             * Decodes a ResultReply message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ResultReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.ResultReply;

            /**
             * Verifies a ResultReply message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ResultReply message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ResultReply
             */
            public static fromObject(object: { [k: string]: any }): account.v1.ResultReply;

            /**
             * Creates a plain object from a ResultReply message. Also converts values to other types if specified.
             * @param message ResultReply
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.ResultReply, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ResultReply to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ResultReply
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a SmsRequest. */
        interface ISmsRequest {

            /** SmsRequest device_auth */
            device_auth?: (account.v1.IDeviceAuth|null);

            /** SmsRequest phone */
            phone?: (string|null);

            /** SmsRequest business_type */
            business_type?: (account.v1.SmsBusinessType|null);
        }

        /** Represents a SmsRequest. */
        class SmsRequest implements ISmsRequest {

            /**
             * Constructs a new SmsRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.ISmsRequest);

            /** SmsRequest device_auth. */
            public device_auth?: (account.v1.IDeviceAuth|null);

            /** SmsRequest phone. */
            public phone: string;

            /** SmsRequest business_type. */
            public business_type: account.v1.SmsBusinessType;

            /**
             * Creates a new SmsRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns SmsRequest instance
             */
            public static create(properties?: account.v1.ISmsRequest): account.v1.SmsRequest;

            /**
             * Encodes the specified SmsRequest message. Does not implicitly {@link account.v1.SmsRequest.verify|verify} messages.
             * @param message SmsRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.ISmsRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified SmsRequest message, length delimited. Does not implicitly {@link account.v1.SmsRequest.verify|verify} messages.
             * @param message SmsRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.ISmsRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a SmsRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns SmsRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.SmsRequest;

            /**
             * Decodes a SmsRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns SmsRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.SmsRequest;

            /**
             * Verifies a SmsRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a SmsRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns SmsRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.SmsRequest;

            /**
             * Creates a plain object from a SmsRequest message. Also converts values to other types if specified.
             * @param message SmsRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.SmsRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this SmsRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for SmsRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a SmsReply. */
        interface ISmsReply {

            /** SmsReply code */
            code?: (number|null);

            /** SmsReply reason */
            reason?: (string|null);

            /** SmsReply message */
            message?: (string|null);

            /** SmsReply data */
            data?: (account.v1.SmsReply.IData|null);
        }

        /** Represents a SmsReply. */
        class SmsReply implements ISmsReply {

            /**
             * Constructs a new SmsReply.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.ISmsReply);

            /** SmsReply code. */
            public code: number;

            /** SmsReply reason. */
            public reason: string;

            /** SmsReply message. */
            public message: string;

            /** SmsReply data. */
            public data?: (account.v1.SmsReply.IData|null);

            /**
             * Creates a new SmsReply instance using the specified properties.
             * @param [properties] Properties to set
             * @returns SmsReply instance
             */
            public static create(properties?: account.v1.ISmsReply): account.v1.SmsReply;

            /**
             * Encodes the specified SmsReply message. Does not implicitly {@link account.v1.SmsReply.verify|verify} messages.
             * @param message SmsReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.ISmsReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified SmsReply message, length delimited. Does not implicitly {@link account.v1.SmsReply.verify|verify} messages.
             * @param message SmsReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.ISmsReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a SmsReply message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns SmsReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.SmsReply;

            /**
             * Decodes a SmsReply message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns SmsReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.SmsReply;

            /**
             * Verifies a SmsReply message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a SmsReply message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns SmsReply
             */
            public static fromObject(object: { [k: string]: any }): account.v1.SmsReply;

            /**
             * Creates a plain object from a SmsReply message. Also converts values to other types if specified.
             * @param message SmsReply
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.SmsReply, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this SmsReply to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for SmsReply
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace SmsReply {

            /** Properties of a Data. */
            interface IData {

                /** Data expire */
                expire?: (number|Long|null);
            }

            /** Represents a Data. */
            class Data implements IData {

                /**
                 * Constructs a new Data.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: account.v1.SmsReply.IData);

                /** Data expire. */
                public expire: (number|Long);

                /**
                 * Creates a new Data instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Data instance
                 */
                public static create(properties?: account.v1.SmsReply.IData): account.v1.SmsReply.Data;

                /**
                 * Encodes the specified Data message. Does not implicitly {@link account.v1.SmsReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: account.v1.SmsReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Data message, length delimited. Does not implicitly {@link account.v1.SmsReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: account.v1.SmsReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Data message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.SmsReply.Data;

                /**
                 * Decodes a Data message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.SmsReply.Data;

                /**
                 * Verifies a Data message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Data message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Data
                 */
                public static fromObject(object: { [k: string]: any }): account.v1.SmsReply.Data;

                /**
                 * Creates a plain object from a Data message. Also converts values to other types if specified.
                 * @param message Data
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: account.v1.SmsReply.Data, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Data to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Data
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a CheckTokenRequest. */
        interface ICheckTokenRequest {

            /** CheckTokenRequest sn */
            sn?: (string|null);

            /** CheckTokenRequest model */
            model?: (string|null);

            /** CheckTokenRequest os_version */
            os_version?: (string|null);

            /** CheckTokenRequest timezone */
            timezone?: (string|null);
        }

        /** Represents a CheckTokenRequest. */
        class CheckTokenRequest implements ICheckTokenRequest {

            /**
             * Constructs a new CheckTokenRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.ICheckTokenRequest);

            /** CheckTokenRequest sn. */
            public sn: string;

            /** CheckTokenRequest model. */
            public model: string;

            /** CheckTokenRequest os_version. */
            public os_version: string;

            /** CheckTokenRequest timezone. */
            public timezone: string;

            /**
             * Creates a new CheckTokenRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns CheckTokenRequest instance
             */
            public static create(properties?: account.v1.ICheckTokenRequest): account.v1.CheckTokenRequest;

            /**
             * Encodes the specified CheckTokenRequest message. Does not implicitly {@link account.v1.CheckTokenRequest.verify|verify} messages.
             * @param message CheckTokenRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.ICheckTokenRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified CheckTokenRequest message, length delimited. Does not implicitly {@link account.v1.CheckTokenRequest.verify|verify} messages.
             * @param message CheckTokenRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.ICheckTokenRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a CheckTokenRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns CheckTokenRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.CheckTokenRequest;

            /**
             * Decodes a CheckTokenRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns CheckTokenRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.CheckTokenRequest;

            /**
             * Verifies a CheckTokenRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a CheckTokenRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns CheckTokenRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.CheckTokenRequest;

            /**
             * Creates a plain object from a CheckTokenRequest message. Also converts values to other types if specified.
             * @param message CheckTokenRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.CheckTokenRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this CheckTokenRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for CheckTokenRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a CheckTokenReply. */
        interface ICheckTokenReply {

            /** CheckTokenReply code */
            code?: (number|null);

            /** CheckTokenReply reason */
            reason?: (string|null);

            /** CheckTokenReply message */
            message?: (string|null);

            /** CheckTokenReply data */
            data?: (account.v1.CheckTokenReply.IData|null);
        }

        /** Represents a CheckTokenReply. */
        class CheckTokenReply implements ICheckTokenReply {

            /**
             * Constructs a new CheckTokenReply.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.ICheckTokenReply);

            /** CheckTokenReply code. */
            public code: number;

            /** CheckTokenReply reason. */
            public reason: string;

            /** CheckTokenReply message. */
            public message: string;

            /** CheckTokenReply data. */
            public data?: (account.v1.CheckTokenReply.IData|null);

            /**
             * Creates a new CheckTokenReply instance using the specified properties.
             * @param [properties] Properties to set
             * @returns CheckTokenReply instance
             */
            public static create(properties?: account.v1.ICheckTokenReply): account.v1.CheckTokenReply;

            /**
             * Encodes the specified CheckTokenReply message. Does not implicitly {@link account.v1.CheckTokenReply.verify|verify} messages.
             * @param message CheckTokenReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.ICheckTokenReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified CheckTokenReply message, length delimited. Does not implicitly {@link account.v1.CheckTokenReply.verify|verify} messages.
             * @param message CheckTokenReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.ICheckTokenReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a CheckTokenReply message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns CheckTokenReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.CheckTokenReply;

            /**
             * Decodes a CheckTokenReply message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns CheckTokenReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.CheckTokenReply;

            /**
             * Verifies a CheckTokenReply message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a CheckTokenReply message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns CheckTokenReply
             */
            public static fromObject(object: { [k: string]: any }): account.v1.CheckTokenReply;

            /**
             * Creates a plain object from a CheckTokenReply message. Also converts values to other types if specified.
             * @param message CheckTokenReply
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.CheckTokenReply, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this CheckTokenReply to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for CheckTokenReply
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace CheckTokenReply {

            /** Properties of a Data. */
            interface IData {

                /** Data token */
                token?: (string|null);
            }

            /** Represents a Data. */
            class Data implements IData {

                /**
                 * Constructs a new Data.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: account.v1.CheckTokenReply.IData);

                /** Data token. */
                public token: string;

                /**
                 * Creates a new Data instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Data instance
                 */
                public static create(properties?: account.v1.CheckTokenReply.IData): account.v1.CheckTokenReply.Data;

                /**
                 * Encodes the specified Data message. Does not implicitly {@link account.v1.CheckTokenReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: account.v1.CheckTokenReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Data message, length delimited. Does not implicitly {@link account.v1.CheckTokenReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: account.v1.CheckTokenReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Data message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.CheckTokenReply.Data;

                /**
                 * Decodes a Data message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.CheckTokenReply.Data;

                /**
                 * Verifies a Data message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Data message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Data
                 */
                public static fromObject(object: { [k: string]: any }): account.v1.CheckTokenReply.Data;

                /**
                 * Creates a plain object from a Data message. Also converts values to other types if specified.
                 * @param message Data
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: account.v1.CheckTokenReply.Data, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Data to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Data
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of an AppData. */
        interface IAppData {

            /** AppData app_id */
            app_id?: (number|null);

            /** AppData valid */
            valid?: (number|null);

            /** AppData valid_start */
            valid_start?: (string|null);

            /** AppData valid_until */
            valid_until?: (string|null);
        }

        /** Represents an AppData. */
        class AppData implements IAppData {

            /**
             * Constructs a new AppData.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IAppData);

            /** AppData app_id. */
            public app_id: number;

            /** AppData valid. */
            public valid: number;

            /** AppData valid_start. */
            public valid_start: string;

            /** AppData valid_until. */
            public valid_until: string;

            /**
             * Creates a new AppData instance using the specified properties.
             * @param [properties] Properties to set
             * @returns AppData instance
             */
            public static create(properties?: account.v1.IAppData): account.v1.AppData;

            /**
             * Encodes the specified AppData message. Does not implicitly {@link account.v1.AppData.verify|verify} messages.
             * @param message AppData message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IAppData, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified AppData message, length delimited. Does not implicitly {@link account.v1.AppData.verify|verify} messages.
             * @param message AppData message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IAppData, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an AppData message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns AppData
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.AppData;

            /**
             * Decodes an AppData message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns AppData
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.AppData;

            /**
             * Verifies an AppData message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an AppData message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns AppData
             */
            public static fromObject(object: { [k: string]: any }): account.v1.AppData;

            /**
             * Creates a plain object from an AppData message. Also converts values to other types if specified.
             * @param message AppData
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.AppData, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this AppData to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for AppData
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an AccountAppReply. */
        interface IAccountAppReply {

            /** AccountAppReply code */
            code?: (number|null);

            /** AccountAppReply reason */
            reason?: (string|null);

            /** AccountAppReply message */
            message?: (string|null);

            /** AccountAppReply data */
            data?: (account.v1.AccountAppReply.IData|null);
        }

        /** Represents an AccountAppReply. */
        class AccountAppReply implements IAccountAppReply {

            /**
             * Constructs a new AccountAppReply.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IAccountAppReply);

            /** AccountAppReply code. */
            public code: number;

            /** AccountAppReply reason. */
            public reason: string;

            /** AccountAppReply message. */
            public message: string;

            /** AccountAppReply data. */
            public data?: (account.v1.AccountAppReply.IData|null);

            /**
             * Creates a new AccountAppReply instance using the specified properties.
             * @param [properties] Properties to set
             * @returns AccountAppReply instance
             */
            public static create(properties?: account.v1.IAccountAppReply): account.v1.AccountAppReply;

            /**
             * Encodes the specified AccountAppReply message. Does not implicitly {@link account.v1.AccountAppReply.verify|verify} messages.
             * @param message AccountAppReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IAccountAppReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified AccountAppReply message, length delimited. Does not implicitly {@link account.v1.AccountAppReply.verify|verify} messages.
             * @param message AccountAppReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IAccountAppReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an AccountAppReply message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns AccountAppReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.AccountAppReply;

            /**
             * Decodes an AccountAppReply message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns AccountAppReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.AccountAppReply;

            /**
             * Verifies an AccountAppReply message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an AccountAppReply message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns AccountAppReply
             */
            public static fromObject(object: { [k: string]: any }): account.v1.AccountAppReply;

            /**
             * Creates a plain object from an AccountAppReply message. Also converts values to other types if specified.
             * @param message AccountAppReply
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.AccountAppReply, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this AccountAppReply to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for AccountAppReply
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace AccountAppReply {

            /** Properties of a Data. */
            interface IData {

                /** Data trial */
                trial?: (account.v1.IAppData[]|null);

                /** Data owned */
                owned?: (account.v1.IAppData[]|null);

                /** Data paying */
                paying?: (account.v1.IAppData[]|null);
            }

            /** Represents a Data. */
            class Data implements IData {

                /**
                 * Constructs a new Data.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: account.v1.AccountAppReply.IData);

                /** Data trial. */
                public trial: account.v1.IAppData[];

                /** Data owned. */
                public owned: account.v1.IAppData[];

                /** Data paying. */
                public paying: account.v1.IAppData[];

                /**
                 * Creates a new Data instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Data instance
                 */
                public static create(properties?: account.v1.AccountAppReply.IData): account.v1.AccountAppReply.Data;

                /**
                 * Encodes the specified Data message. Does not implicitly {@link account.v1.AccountAppReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: account.v1.AccountAppReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Data message, length delimited. Does not implicitly {@link account.v1.AccountAppReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: account.v1.AccountAppReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Data message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.AccountAppReply.Data;

                /**
                 * Decodes a Data message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.AccountAppReply.Data;

                /**
                 * Verifies a Data message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Data message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Data
                 */
                public static fromObject(object: { [k: string]: any }): account.v1.AccountAppReply.Data;

                /**
                 * Creates a plain object from a Data message. Also converts values to other types if specified.
                 * @param message Data
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: account.v1.AccountAppReply.Data, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Data to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Data
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a TrialAppRequest. */
        interface ITrialAppRequest {

            /** TrialAppRequest app_id */
            app_id?: (number|null);

            /** TrialAppRequest trial_type */
            trial_type?: (number|null);
        }

        /** Represents a TrialAppRequest. */
        class TrialAppRequest implements ITrialAppRequest {

            /**
             * Constructs a new TrialAppRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.ITrialAppRequest);

            /** TrialAppRequest app_id. */
            public app_id: number;

            /** TrialAppRequest trial_type. */
            public trial_type: number;

            /**
             * Creates a new TrialAppRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns TrialAppRequest instance
             */
            public static create(properties?: account.v1.ITrialAppRequest): account.v1.TrialAppRequest;

            /**
             * Encodes the specified TrialAppRequest message. Does not implicitly {@link account.v1.TrialAppRequest.verify|verify} messages.
             * @param message TrialAppRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.ITrialAppRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified TrialAppRequest message, length delimited. Does not implicitly {@link account.v1.TrialAppRequest.verify|verify} messages.
             * @param message TrialAppRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.ITrialAppRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a TrialAppRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns TrialAppRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.TrialAppRequest;

            /**
             * Decodes a TrialAppRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns TrialAppRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.TrialAppRequest;

            /**
             * Verifies a TrialAppRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a TrialAppRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns TrialAppRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.TrialAppRequest;

            /**
             * Creates a plain object from a TrialAppRequest message. Also converts values to other types if specified.
             * @param message TrialAppRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.TrialAppRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this TrialAppRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for TrialAppRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RecentAppData. */
        interface IRecentAppData {

            /** RecentAppData app_id */
            app_id?: (number|null);

            /** RecentAppData use_time */
            use_time?: (string|null);
        }

        /** Represents a RecentAppData. */
        class RecentAppData implements IRecentAppData {

            /**
             * Constructs a new RecentAppData.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IRecentAppData);

            /** RecentAppData app_id. */
            public app_id: number;

            /** RecentAppData use_time. */
            public use_time: string;

            /**
             * Creates a new RecentAppData instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RecentAppData instance
             */
            public static create(properties?: account.v1.IRecentAppData): account.v1.RecentAppData;

            /**
             * Encodes the specified RecentAppData message. Does not implicitly {@link account.v1.RecentAppData.verify|verify} messages.
             * @param message RecentAppData message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IRecentAppData, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RecentAppData message, length delimited. Does not implicitly {@link account.v1.RecentAppData.verify|verify} messages.
             * @param message RecentAppData message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IRecentAppData, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RecentAppData message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RecentAppData
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.RecentAppData;

            /**
             * Decodes a RecentAppData message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RecentAppData
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.RecentAppData;

            /**
             * Verifies a RecentAppData message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RecentAppData message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RecentAppData
             */
            public static fromObject(object: { [k: string]: any }): account.v1.RecentAppData;

            /**
             * Creates a plain object from a RecentAppData message. Also converts values to other types if specified.
             * @param message RecentAppData
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.RecentAppData, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RecentAppData to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RecentAppData
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RecentAppReply. */
        interface IRecentAppReply {

            /** RecentAppReply code */
            code?: (number|null);

            /** RecentAppReply reason */
            reason?: (string|null);

            /** RecentAppReply message */
            message?: (string|null);

            /** RecentAppReply data */
            data?: (account.v1.RecentAppReply.IData|null);
        }

        /** Represents a RecentAppReply. */
        class RecentAppReply implements IRecentAppReply {

            /**
             * Constructs a new RecentAppReply.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IRecentAppReply);

            /** RecentAppReply code. */
            public code: number;

            /** RecentAppReply reason. */
            public reason: string;

            /** RecentAppReply message. */
            public message: string;

            /** RecentAppReply data. */
            public data?: (account.v1.RecentAppReply.IData|null);

            /**
             * Creates a new RecentAppReply instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RecentAppReply instance
             */
            public static create(properties?: account.v1.IRecentAppReply): account.v1.RecentAppReply;

            /**
             * Encodes the specified RecentAppReply message. Does not implicitly {@link account.v1.RecentAppReply.verify|verify} messages.
             * @param message RecentAppReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IRecentAppReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RecentAppReply message, length delimited. Does not implicitly {@link account.v1.RecentAppReply.verify|verify} messages.
             * @param message RecentAppReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IRecentAppReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RecentAppReply message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RecentAppReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.RecentAppReply;

            /**
             * Decodes a RecentAppReply message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RecentAppReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.RecentAppReply;

            /**
             * Verifies a RecentAppReply message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RecentAppReply message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RecentAppReply
             */
            public static fromObject(object: { [k: string]: any }): account.v1.RecentAppReply;

            /**
             * Creates a plain object from a RecentAppReply message. Also converts values to other types if specified.
             * @param message RecentAppReply
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.RecentAppReply, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RecentAppReply to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RecentAppReply
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace RecentAppReply {

            /** Properties of a Data. */
            interface IData {

                /** Data recent */
                recent?: (account.v1.IRecentAppData[]|null);
            }

            /** Represents a Data. */
            class Data implements IData {

                /**
                 * Constructs a new Data.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: account.v1.RecentAppReply.IData);

                /** Data recent. */
                public recent: account.v1.IRecentAppData[];

                /**
                 * Creates a new Data instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Data instance
                 */
                public static create(properties?: account.v1.RecentAppReply.IData): account.v1.RecentAppReply.Data;

                /**
                 * Encodes the specified Data message. Does not implicitly {@link account.v1.RecentAppReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: account.v1.RecentAppReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Data message, length delimited. Does not implicitly {@link account.v1.RecentAppReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: account.v1.RecentAppReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Data message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.RecentAppReply.Data;

                /**
                 * Decodes a Data message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.RecentAppReply.Data;

                /**
                 * Verifies a Data message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Data message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Data
                 */
                public static fromObject(object: { [k: string]: any }): account.v1.RecentAppReply.Data;

                /**
                 * Creates a plain object from a Data message. Also converts values to other types if specified.
                 * @param message Data
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: account.v1.RecentAppReply.Data, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Data to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Data
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a RecentAppSaveRequest. */
        interface IRecentAppSaveRequest {

            /** RecentAppSaveRequest recent */
            recent?: (account.v1.IRecentAppData[]|null);
        }

        /** Represents a RecentAppSaveRequest. */
        class RecentAppSaveRequest implements IRecentAppSaveRequest {

            /**
             * Constructs a new RecentAppSaveRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IRecentAppSaveRequest);

            /** RecentAppSaveRequest recent. */
            public recent: account.v1.IRecentAppData[];

            /**
             * Creates a new RecentAppSaveRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RecentAppSaveRequest instance
             */
            public static create(properties?: account.v1.IRecentAppSaveRequest): account.v1.RecentAppSaveRequest;

            /**
             * Encodes the specified RecentAppSaveRequest message. Does not implicitly {@link account.v1.RecentAppSaveRequest.verify|verify} messages.
             * @param message RecentAppSaveRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IRecentAppSaveRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RecentAppSaveRequest message, length delimited. Does not implicitly {@link account.v1.RecentAppSaveRequest.verify|verify} messages.
             * @param message RecentAppSaveRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IRecentAppSaveRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RecentAppSaveRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RecentAppSaveRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.RecentAppSaveRequest;

            /**
             * Decodes a RecentAppSaveRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RecentAppSaveRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.RecentAppSaveRequest;

            /**
             * Verifies a RecentAppSaveRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RecentAppSaveRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RecentAppSaveRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.RecentAppSaveRequest;

            /**
             * Creates a plain object from a RecentAppSaveRequest message. Also converts values to other types if specified.
             * @param message RecentAppSaveRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.RecentAppSaveRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RecentAppSaveRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RecentAppSaveRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a CreateUserRequest. */
        interface ICreateUserRequest {

            /** CreateUserRequest nickname */
            nickname?: (string|null);

            /** CreateUserRequest avatar */
            avatar?: (string|null);

            /** CreateUserRequest feature */
            feature?: (Uint8Array|null);
        }

        /** Represents a CreateUserRequest. */
        class CreateUserRequest implements ICreateUserRequest {

            /**
             * Constructs a new CreateUserRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.ICreateUserRequest);

            /** CreateUserRequest nickname. */
            public nickname: string;

            /** CreateUserRequest avatar. */
            public avatar: string;

            /** CreateUserRequest feature. */
            public feature: Uint8Array;

            /**
             * Creates a new CreateUserRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns CreateUserRequest instance
             */
            public static create(properties?: account.v1.ICreateUserRequest): account.v1.CreateUserRequest;

            /**
             * Encodes the specified CreateUserRequest message. Does not implicitly {@link account.v1.CreateUserRequest.verify|verify} messages.
             * @param message CreateUserRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.ICreateUserRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified CreateUserRequest message, length delimited. Does not implicitly {@link account.v1.CreateUserRequest.verify|verify} messages.
             * @param message CreateUserRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.ICreateUserRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a CreateUserRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns CreateUserRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.CreateUserRequest;

            /**
             * Decodes a CreateUserRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns CreateUserRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.CreateUserRequest;

            /**
             * Verifies a CreateUserRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a CreateUserRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns CreateUserRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.CreateUserRequest;

            /**
             * Creates a plain object from a CreateUserRequest message. Also converts values to other types if specified.
             * @param message CreateUserRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.CreateUserRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this CreateUserRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for CreateUserRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a CreateUserReply. */
        interface ICreateUserReply {

            /** CreateUserReply code */
            code?: (number|null);

            /** CreateUserReply reason */
            reason?: (string|null);

            /** CreateUserReply message */
            message?: (string|null);

            /** CreateUserReply data */
            data?: (account.v1.CreateUserReply.IData|null);
        }

        /** Represents a CreateUserReply. */
        class CreateUserReply implements ICreateUserReply {

            /**
             * Constructs a new CreateUserReply.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.ICreateUserReply);

            /** CreateUserReply code. */
            public code: number;

            /** CreateUserReply reason. */
            public reason: string;

            /** CreateUserReply message. */
            public message: string;

            /** CreateUserReply data. */
            public data?: (account.v1.CreateUserReply.IData|null);

            /**
             * Creates a new CreateUserReply instance using the specified properties.
             * @param [properties] Properties to set
             * @returns CreateUserReply instance
             */
            public static create(properties?: account.v1.ICreateUserReply): account.v1.CreateUserReply;

            /**
             * Encodes the specified CreateUserReply message. Does not implicitly {@link account.v1.CreateUserReply.verify|verify} messages.
             * @param message CreateUserReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.ICreateUserReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified CreateUserReply message, length delimited. Does not implicitly {@link account.v1.CreateUserReply.verify|verify} messages.
             * @param message CreateUserReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.ICreateUserReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a CreateUserReply message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns CreateUserReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.CreateUserReply;

            /**
             * Decodes a CreateUserReply message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns CreateUserReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.CreateUserReply;

            /**
             * Verifies a CreateUserReply message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a CreateUserReply message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns CreateUserReply
             */
            public static fromObject(object: { [k: string]: any }): account.v1.CreateUserReply;

            /**
             * Creates a plain object from a CreateUserReply message. Also converts values to other types if specified.
             * @param message CreateUserReply
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.CreateUserReply, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this CreateUserReply to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for CreateUserReply
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace CreateUserReply {

            /** Properties of a Data. */
            interface IData {

                /** Data user_id */
                user_id?: (number|Long|null);
            }

            /** Represents a Data. */
            class Data implements IData {

                /**
                 * Constructs a new Data.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: account.v1.CreateUserReply.IData);

                /** Data user_id. */
                public user_id: (number|Long);

                /**
                 * Creates a new Data instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Data instance
                 */
                public static create(properties?: account.v1.CreateUserReply.IData): account.v1.CreateUserReply.Data;

                /**
                 * Encodes the specified Data message. Does not implicitly {@link account.v1.CreateUserReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: account.v1.CreateUserReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Data message, length delimited. Does not implicitly {@link account.v1.CreateUserReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: account.v1.CreateUserReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Data message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.CreateUserReply.Data;

                /**
                 * Decodes a Data message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.CreateUserReply.Data;

                /**
                 * Verifies a Data message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Data message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Data
                 */
                public static fromObject(object: { [k: string]: any }): account.v1.CreateUserReply.Data;

                /**
                 * Creates a plain object from a Data message. Also converts values to other types if specified.
                 * @param message Data
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: account.v1.CreateUserReply.Data, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Data to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Data
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a UserListReply. */
        interface IUserListReply {

            /** UserListReply code */
            code?: (number|null);

            /** UserListReply reason */
            reason?: (string|null);

            /** UserListReply message */
            message?: (string|null);

            /** UserListReply data */
            data?: (account.v1.UserListReply.IData|null);
        }

        /** Represents a UserListReply. */
        class UserListReply implements IUserListReply {

            /**
             * Constructs a new UserListReply.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IUserListReply);

            /** UserListReply code. */
            public code: number;

            /** UserListReply reason. */
            public reason: string;

            /** UserListReply message. */
            public message: string;

            /** UserListReply data. */
            public data?: (account.v1.UserListReply.IData|null);

            /**
             * Creates a new UserListReply instance using the specified properties.
             * @param [properties] Properties to set
             * @returns UserListReply instance
             */
            public static create(properties?: account.v1.IUserListReply): account.v1.UserListReply;

            /**
             * Encodes the specified UserListReply message. Does not implicitly {@link account.v1.UserListReply.verify|verify} messages.
             * @param message UserListReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IUserListReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified UserListReply message, length delimited. Does not implicitly {@link account.v1.UserListReply.verify|verify} messages.
             * @param message UserListReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IUserListReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a UserListReply message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns UserListReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.UserListReply;

            /**
             * Decodes a UserListReply message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns UserListReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.UserListReply;

            /**
             * Verifies a UserListReply message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a UserListReply message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns UserListReply
             */
            public static fromObject(object: { [k: string]: any }): account.v1.UserListReply;

            /**
             * Creates a plain object from a UserListReply message. Also converts values to other types if specified.
             * @param message UserListReply
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.UserListReply, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this UserListReply to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for UserListReply
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace UserListReply {

            /** Properties of a Data. */
            interface IData {

                /** Data users */
                users?: (account.v1.IUser[]|null);
            }

            /** Represents a Data. */
            class Data implements IData {

                /**
                 * Constructs a new Data.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: account.v1.UserListReply.IData);

                /** Data users. */
                public users: account.v1.IUser[];

                /**
                 * Creates a new Data instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Data instance
                 */
                public static create(properties?: account.v1.UserListReply.IData): account.v1.UserListReply.Data;

                /**
                 * Encodes the specified Data message. Does not implicitly {@link account.v1.UserListReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: account.v1.UserListReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Data message, length delimited. Does not implicitly {@link account.v1.UserListReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: account.v1.UserListReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Data message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.UserListReply.Data;

                /**
                 * Decodes a Data message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.UserListReply.Data;

                /**
                 * Verifies a Data message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Data message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Data
                 */
                public static fromObject(object: { [k: string]: any }): account.v1.UserListReply.Data;

                /**
                 * Creates a plain object from a Data message. Also converts values to other types if specified.
                 * @param message Data
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: account.v1.UserListReply.Data, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Data to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Data
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a UserScore. */
        interface IUserScore {

            /** UserScore app_id */
            app_id?: (number|null);

            /** UserScore user_id */
            user_id?: (number|Long|null);

            /** UserScore round */
            round?: (number|null);

            /** UserScore score */
            score?: (number|null);
        }

        /** Represents a UserScore. */
        class UserScore implements IUserScore {

            /**
             * Constructs a new UserScore.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IUserScore);

            /** UserScore app_id. */
            public app_id: number;

            /** UserScore user_id. */
            public user_id: (number|Long);

            /** UserScore round. */
            public round: number;

            /** UserScore score. */
            public score: number;

            /**
             * Creates a new UserScore instance using the specified properties.
             * @param [properties] Properties to set
             * @returns UserScore instance
             */
            public static create(properties?: account.v1.IUserScore): account.v1.UserScore;

            /**
             * Encodes the specified UserScore message. Does not implicitly {@link account.v1.UserScore.verify|verify} messages.
             * @param message UserScore message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IUserScore, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified UserScore message, length delimited. Does not implicitly {@link account.v1.UserScore.verify|verify} messages.
             * @param message UserScore message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IUserScore, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a UserScore message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns UserScore
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.UserScore;

            /**
             * Decodes a UserScore message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns UserScore
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.UserScore;

            /**
             * Verifies a UserScore message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a UserScore message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns UserScore
             */
            public static fromObject(object: { [k: string]: any }): account.v1.UserScore;

            /**
             * Creates a plain object from a UserScore message. Also converts values to other types if specified.
             * @param message UserScore
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.UserScore, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this UserScore to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for UserScore
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ScoreUpsertRequest. */
        interface IScoreUpsertRequest {

            /** ScoreUpsertRequest scores */
            scores?: (account.v1.IUserScore[]|null);
        }

        /** Represents a ScoreUpsertRequest. */
        class ScoreUpsertRequest implements IScoreUpsertRequest {

            /**
             * Constructs a new ScoreUpsertRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IScoreUpsertRequest);

            /** ScoreUpsertRequest scores. */
            public scores: account.v1.IUserScore[];

            /**
             * Creates a new ScoreUpsertRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ScoreUpsertRequest instance
             */
            public static create(properties?: account.v1.IScoreUpsertRequest): account.v1.ScoreUpsertRequest;

            /**
             * Encodes the specified ScoreUpsertRequest message. Does not implicitly {@link account.v1.ScoreUpsertRequest.verify|verify} messages.
             * @param message ScoreUpsertRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IScoreUpsertRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ScoreUpsertRequest message, length delimited. Does not implicitly {@link account.v1.ScoreUpsertRequest.verify|verify} messages.
             * @param message ScoreUpsertRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IScoreUpsertRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ScoreUpsertRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ScoreUpsertRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.ScoreUpsertRequest;

            /**
             * Decodes a ScoreUpsertRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ScoreUpsertRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.ScoreUpsertRequest;

            /**
             * Verifies a ScoreUpsertRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ScoreUpsertRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ScoreUpsertRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.ScoreUpsertRequest;

            /**
             * Creates a plain object from a ScoreUpsertRequest message. Also converts values to other types if specified.
             * @param message ScoreUpsertRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.ScoreUpsertRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ScoreUpsertRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ScoreUpsertRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ScoreRequest. */
        interface IScoreRequest {

            /** ScoreRequest app_id */
            app_id?: (number|null);

            /** ScoreRequest user_id */
            user_id?: (number|Long|null);

            /** ScoreRequest round */
            round?: (number|null);
        }

        /** Represents a ScoreRequest. */
        class ScoreRequest implements IScoreRequest {

            /**
             * Constructs a new ScoreRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IScoreRequest);

            /** ScoreRequest app_id. */
            public app_id: number;

            /** ScoreRequest user_id. */
            public user_id: (number|Long);

            /** ScoreRequest round. */
            public round: number;

            /**
             * Creates a new ScoreRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ScoreRequest instance
             */
            public static create(properties?: account.v1.IScoreRequest): account.v1.ScoreRequest;

            /**
             * Encodes the specified ScoreRequest message. Does not implicitly {@link account.v1.ScoreRequest.verify|verify} messages.
             * @param message ScoreRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IScoreRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ScoreRequest message, length delimited. Does not implicitly {@link account.v1.ScoreRequest.verify|verify} messages.
             * @param message ScoreRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IScoreRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ScoreRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ScoreRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.ScoreRequest;

            /**
             * Decodes a ScoreRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ScoreRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.ScoreRequest;

            /**
             * Verifies a ScoreRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ScoreRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ScoreRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.ScoreRequest;

            /**
             * Creates a plain object from a ScoreRequest message. Also converts values to other types if specified.
             * @param message ScoreRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.ScoreRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ScoreRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ScoreRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoundScore. */
        interface IRoundScore {

            /** RoundScore round */
            round?: (number|null);

            /** RoundScore score */
            score?: (number|null);
        }

        /** Represents a RoundScore. */
        class RoundScore implements IRoundScore {

            /**
             * Constructs a new RoundScore.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IRoundScore);

            /** RoundScore round. */
            public round: number;

            /** RoundScore score. */
            public score: number;

            /**
             * Creates a new RoundScore instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoundScore instance
             */
            public static create(properties?: account.v1.IRoundScore): account.v1.RoundScore;

            /**
             * Encodes the specified RoundScore message. Does not implicitly {@link account.v1.RoundScore.verify|verify} messages.
             * @param message RoundScore message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IRoundScore, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoundScore message, length delimited. Does not implicitly {@link account.v1.RoundScore.verify|verify} messages.
             * @param message RoundScore message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IRoundScore, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoundScore message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoundScore
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.RoundScore;

            /**
             * Decodes a RoundScore message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoundScore
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.RoundScore;

            /**
             * Verifies a RoundScore message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoundScore message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoundScore
             */
            public static fromObject(object: { [k: string]: any }): account.v1.RoundScore;

            /**
             * Creates a plain object from a RoundScore message. Also converts values to other types if specified.
             * @param message RoundScore
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.RoundScore, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoundScore to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoundScore
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ScoreReply. */
        interface IScoreReply {

            /** ScoreReply code */
            code?: (number|null);

            /** ScoreReply reason */
            reason?: (string|null);

            /** ScoreReply message */
            message?: (string|null);

            /** ScoreReply data */
            data?: (account.v1.ScoreReply.IData|null);
        }

        /** Represents a ScoreReply. */
        class ScoreReply implements IScoreReply {

            /**
             * Constructs a new ScoreReply.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IScoreReply);

            /** ScoreReply code. */
            public code: number;

            /** ScoreReply reason. */
            public reason: string;

            /** ScoreReply message. */
            public message: string;

            /** ScoreReply data. */
            public data?: (account.v1.ScoreReply.IData|null);

            /**
             * Creates a new ScoreReply instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ScoreReply instance
             */
            public static create(properties?: account.v1.IScoreReply): account.v1.ScoreReply;

            /**
             * Encodes the specified ScoreReply message. Does not implicitly {@link account.v1.ScoreReply.verify|verify} messages.
             * @param message ScoreReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IScoreReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ScoreReply message, length delimited. Does not implicitly {@link account.v1.ScoreReply.verify|verify} messages.
             * @param message ScoreReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IScoreReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ScoreReply message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ScoreReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.ScoreReply;

            /**
             * Decodes a ScoreReply message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ScoreReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.ScoreReply;

            /**
             * Verifies a ScoreReply message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ScoreReply message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ScoreReply
             */
            public static fromObject(object: { [k: string]: any }): account.v1.ScoreReply;

            /**
             * Creates a plain object from a ScoreReply message. Also converts values to other types if specified.
             * @param message ScoreReply
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.ScoreReply, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ScoreReply to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ScoreReply
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace ScoreReply {

            /** Properties of a Data. */
            interface IData {

                /** Data scores */
                scores?: (account.v1.IRoundScore[]|null);
            }

            /** Represents a Data. */
            class Data implements IData {

                /**
                 * Constructs a new Data.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: account.v1.ScoreReply.IData);

                /** Data scores. */
                public scores: account.v1.IRoundScore[];

                /**
                 * Creates a new Data instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Data instance
                 */
                public static create(properties?: account.v1.ScoreReply.IData): account.v1.ScoreReply.Data;

                /**
                 * Encodes the specified Data message. Does not implicitly {@link account.v1.ScoreReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: account.v1.ScoreReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Data message, length delimited. Does not implicitly {@link account.v1.ScoreReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: account.v1.ScoreReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Data message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.ScoreReply.Data;

                /**
                 * Decodes a Data message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.ScoreReply.Data;

                /**
                 * Verifies a Data message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Data message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Data
                 */
                public static fromObject(object: { [k: string]: any }): account.v1.ScoreReply.Data;

                /**
                 * Creates a plain object from a Data message. Also converts values to other types if specified.
                 * @param message Data
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: account.v1.ScoreReply.Data, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Data to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Data
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a UserValue. */
        interface IUserValue {

            /** UserValue app_id */
            app_id?: (number|null);

            /** UserValue user_id */
            user_id?: (number|Long|null);

            /** UserValue type */
            type?: (number|null);

            /** UserValue val */
            val?: (number|null);
        }

        /** Represents a UserValue. */
        class UserValue implements IUserValue {

            /**
             * Constructs a new UserValue.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IUserValue);

            /** UserValue app_id. */
            public app_id: number;

            /** UserValue user_id. */
            public user_id: (number|Long);

            /** UserValue type. */
            public type: number;

            /** UserValue val. */
            public val: number;

            /**
             * Creates a new UserValue instance using the specified properties.
             * @param [properties] Properties to set
             * @returns UserValue instance
             */
            public static create(properties?: account.v1.IUserValue): account.v1.UserValue;

            /**
             * Encodes the specified UserValue message. Does not implicitly {@link account.v1.UserValue.verify|verify} messages.
             * @param message UserValue message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IUserValue, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified UserValue message, length delimited. Does not implicitly {@link account.v1.UserValue.verify|verify} messages.
             * @param message UserValue message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IUserValue, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a UserValue message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns UserValue
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.UserValue;

            /**
             * Decodes a UserValue message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns UserValue
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.UserValue;

            /**
             * Verifies a UserValue message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a UserValue message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns UserValue
             */
            public static fromObject(object: { [k: string]: any }): account.v1.UserValue;

            /**
             * Creates a plain object from a UserValue message. Also converts values to other types if specified.
             * @param message UserValue
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.UserValue, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this UserValue to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for UserValue
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ValueUpdateRequest. */
        interface IValueUpdateRequest {

            /** ValueUpdateRequest values */
            values?: (account.v1.IUserValue[]|null);
        }

        /** Represents a ValueUpdateRequest. */
        class ValueUpdateRequest implements IValueUpdateRequest {

            /**
             * Constructs a new ValueUpdateRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IValueUpdateRequest);

            /** ValueUpdateRequest values. */
            public values: account.v1.IUserValue[];

            /**
             * Creates a new ValueUpdateRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ValueUpdateRequest instance
             */
            public static create(properties?: account.v1.IValueUpdateRequest): account.v1.ValueUpdateRequest;

            /**
             * Encodes the specified ValueUpdateRequest message. Does not implicitly {@link account.v1.ValueUpdateRequest.verify|verify} messages.
             * @param message ValueUpdateRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IValueUpdateRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ValueUpdateRequest message, length delimited. Does not implicitly {@link account.v1.ValueUpdateRequest.verify|verify} messages.
             * @param message ValueUpdateRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IValueUpdateRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ValueUpdateRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ValueUpdateRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.ValueUpdateRequest;

            /**
             * Decodes a ValueUpdateRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ValueUpdateRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.ValueUpdateRequest;

            /**
             * Verifies a ValueUpdateRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ValueUpdateRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ValueUpdateRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.ValueUpdateRequest;

            /**
             * Creates a plain object from a ValueUpdateRequest message. Also converts values to other types if specified.
             * @param message ValueUpdateRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.ValueUpdateRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ValueUpdateRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ValueUpdateRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ValueRequest. */
        interface IValueRequest {

            /** ValueRequest app_id */
            app_id?: (number|null);

            /** ValueRequest user_id */
            user_id?: (number|Long|null);

            /** ValueRequest type */
            type?: (number|null);
        }

        /** Represents a ValueRequest. */
        class ValueRequest implements IValueRequest {

            /**
             * Constructs a new ValueRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IValueRequest);

            /** ValueRequest app_id. */
            public app_id: number;

            /** ValueRequest user_id. */
            public user_id: (number|Long);

            /** ValueRequest type. */
            public type: number;

            /**
             * Creates a new ValueRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ValueRequest instance
             */
            public static create(properties?: account.v1.IValueRequest): account.v1.ValueRequest;

            /**
             * Encodes the specified ValueRequest message. Does not implicitly {@link account.v1.ValueRequest.verify|verify} messages.
             * @param message ValueRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IValueRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ValueRequest message, length delimited. Does not implicitly {@link account.v1.ValueRequest.verify|verify} messages.
             * @param message ValueRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IValueRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ValueRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ValueRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.ValueRequest;

            /**
             * Decodes a ValueRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ValueRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.ValueRequest;

            /**
             * Verifies a ValueRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ValueRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ValueRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.ValueRequest;

            /**
             * Creates a plain object from a ValueRequest message. Also converts values to other types if specified.
             * @param message ValueRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.ValueRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ValueRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ValueRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a TypeValue. */
        interface ITypeValue {

            /** TypeValue type */
            type?: (number|null);

            /** TypeValue val */
            val?: (number|null);
        }

        /** Represents a TypeValue. */
        class TypeValue implements ITypeValue {

            /**
             * Constructs a new TypeValue.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.ITypeValue);

            /** TypeValue type. */
            public type: number;

            /** TypeValue val. */
            public val: number;

            /**
             * Creates a new TypeValue instance using the specified properties.
             * @param [properties] Properties to set
             * @returns TypeValue instance
             */
            public static create(properties?: account.v1.ITypeValue): account.v1.TypeValue;

            /**
             * Encodes the specified TypeValue message. Does not implicitly {@link account.v1.TypeValue.verify|verify} messages.
             * @param message TypeValue message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.ITypeValue, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified TypeValue message, length delimited. Does not implicitly {@link account.v1.TypeValue.verify|verify} messages.
             * @param message TypeValue message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.ITypeValue, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a TypeValue message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns TypeValue
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.TypeValue;

            /**
             * Decodes a TypeValue message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns TypeValue
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.TypeValue;

            /**
             * Verifies a TypeValue message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a TypeValue message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns TypeValue
             */
            public static fromObject(object: { [k: string]: any }): account.v1.TypeValue;

            /**
             * Creates a plain object from a TypeValue message. Also converts values to other types if specified.
             * @param message TypeValue
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.TypeValue, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this TypeValue to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for TypeValue
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ValueReply. */
        interface IValueReply {

            /** ValueReply code */
            code?: (number|null);

            /** ValueReply reason */
            reason?: (string|null);

            /** ValueReply message */
            message?: (string|null);

            /** ValueReply data */
            data?: (account.v1.ValueReply.IData|null);
        }

        /** Represents a ValueReply. */
        class ValueReply implements IValueReply {

            /**
             * Constructs a new ValueReply.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IValueReply);

            /** ValueReply code. */
            public code: number;

            /** ValueReply reason. */
            public reason: string;

            /** ValueReply message. */
            public message: string;

            /** ValueReply data. */
            public data?: (account.v1.ValueReply.IData|null);

            /**
             * Creates a new ValueReply instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ValueReply instance
             */
            public static create(properties?: account.v1.IValueReply): account.v1.ValueReply;

            /**
             * Encodes the specified ValueReply message. Does not implicitly {@link account.v1.ValueReply.verify|verify} messages.
             * @param message ValueReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IValueReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ValueReply message, length delimited. Does not implicitly {@link account.v1.ValueReply.verify|verify} messages.
             * @param message ValueReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IValueReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ValueReply message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ValueReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.ValueReply;

            /**
             * Decodes a ValueReply message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ValueReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.ValueReply;

            /**
             * Verifies a ValueReply message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ValueReply message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ValueReply
             */
            public static fromObject(object: { [k: string]: any }): account.v1.ValueReply;

            /**
             * Creates a plain object from a ValueReply message. Also converts values to other types if specified.
             * @param message ValueReply
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.ValueReply, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ValueReply to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ValueReply
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace ValueReply {

            /** Properties of a Data. */
            interface IData {

                /** Data values */
                values?: (account.v1.ITypeValue[]|null);
            }

            /** Represents a Data. */
            class Data implements IData {

                /**
                 * Constructs a new Data.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: account.v1.ValueReply.IData);

                /** Data values. */
                public values: account.v1.ITypeValue[];

                /**
                 * Creates a new Data instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Data instance
                 */
                public static create(properties?: account.v1.ValueReply.IData): account.v1.ValueReply.Data;

                /**
                 * Encodes the specified Data message. Does not implicitly {@link account.v1.ValueReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: account.v1.ValueReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Data message, length delimited. Does not implicitly {@link account.v1.ValueReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: account.v1.ValueReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Data message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.ValueReply.Data;

                /**
                 * Decodes a Data message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.ValueReply.Data;

                /**
                 * Verifies a Data message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Data message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Data
                 */
                public static fromObject(object: { [k: string]: any }): account.v1.ValueReply.Data;

                /**
                 * Creates a plain object from a Data message. Also converts values to other types if specified.
                 * @param message Data
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: account.v1.ValueReply.Data, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Data to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Data
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a UserGameSaveRequest. */
        interface IUserGameSaveRequest {

            /** UserGameSaveRequest app_id */
            app_id?: (number|null);

            /** UserGameSaveRequest user_id */
            user_id?: (number|Long|null);

            /** UserGameSaveRequest checksum */
            checksum?: (string|null);

            /** UserGameSaveRequest save_data */
            save_data?: (Uint8Array|null);

            /** UserGameSaveRequest format */
            format?: (number|null);
        }

        /** Represents a UserGameSaveRequest. */
        class UserGameSaveRequest implements IUserGameSaveRequest {

            /**
             * Constructs a new UserGameSaveRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IUserGameSaveRequest);

            /** UserGameSaveRequest app_id. */
            public app_id: number;

            /** UserGameSaveRequest user_id. */
            public user_id: (number|Long);

            /** UserGameSaveRequest checksum. */
            public checksum: string;

            /** UserGameSaveRequest save_data. */
            public save_data: Uint8Array;

            /** UserGameSaveRequest format. */
            public format: number;

            /**
             * Creates a new UserGameSaveRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns UserGameSaveRequest instance
             */
            public static create(properties?: account.v1.IUserGameSaveRequest): account.v1.UserGameSaveRequest;

            /**
             * Encodes the specified UserGameSaveRequest message. Does not implicitly {@link account.v1.UserGameSaveRequest.verify|verify} messages.
             * @param message UserGameSaveRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IUserGameSaveRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified UserGameSaveRequest message, length delimited. Does not implicitly {@link account.v1.UserGameSaveRequest.verify|verify} messages.
             * @param message UserGameSaveRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IUserGameSaveRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a UserGameSaveRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns UserGameSaveRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.UserGameSaveRequest;

            /**
             * Decodes a UserGameSaveRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns UserGameSaveRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.UserGameSaveRequest;

            /**
             * Verifies a UserGameSaveRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a UserGameSaveRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns UserGameSaveRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.UserGameSaveRequest;

            /**
             * Creates a plain object from a UserGameSaveRequest message. Also converts values to other types if specified.
             * @param message UserGameSaveRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.UserGameSaveRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this UserGameSaveRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for UserGameSaveRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a UserGameRequest. */
        interface IUserGameRequest {

            /** UserGameRequest app_id */
            app_id?: (number|null);

            /** UserGameRequest user_id */
            user_id?: (number|Long|null);
        }

        /** Represents a UserGameRequest. */
        class UserGameRequest implements IUserGameRequest {

            /**
             * Constructs a new UserGameRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IUserGameRequest);

            /** UserGameRequest app_id. */
            public app_id: number;

            /** UserGameRequest user_id. */
            public user_id: (number|Long);

            /**
             * Creates a new UserGameRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns UserGameRequest instance
             */
            public static create(properties?: account.v1.IUserGameRequest): account.v1.UserGameRequest;

            /**
             * Encodes the specified UserGameRequest message. Does not implicitly {@link account.v1.UserGameRequest.verify|verify} messages.
             * @param message UserGameRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IUserGameRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified UserGameRequest message, length delimited. Does not implicitly {@link account.v1.UserGameRequest.verify|verify} messages.
             * @param message UserGameRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IUserGameRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a UserGameRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns UserGameRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.UserGameRequest;

            /**
             * Decodes a UserGameRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns UserGameRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.UserGameRequest;

            /**
             * Verifies a UserGameRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a UserGameRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns UserGameRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.UserGameRequest;

            /**
             * Creates a plain object from a UserGameRequest message. Also converts values to other types if specified.
             * @param message UserGameRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.UserGameRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this UserGameRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for UserGameRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GameSaveReply. */
        interface IGameSaveReply {

            /** GameSaveReply code */
            code?: (number|null);

            /** GameSaveReply reason */
            reason?: (string|null);

            /** GameSaveReply message */
            message?: (string|null);

            /** GameSaveReply data */
            data?: (account.v1.GameSaveReply.IData|null);
        }

        /** Represents a GameSaveReply. */
        class GameSaveReply implements IGameSaveReply {

            /**
             * Constructs a new GameSaveReply.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IGameSaveReply);

            /** GameSaveReply code. */
            public code: number;

            /** GameSaveReply reason. */
            public reason: string;

            /** GameSaveReply message. */
            public message: string;

            /** GameSaveReply data. */
            public data?: (account.v1.GameSaveReply.IData|null);

            /**
             * Creates a new GameSaveReply instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GameSaveReply instance
             */
            public static create(properties?: account.v1.IGameSaveReply): account.v1.GameSaveReply;

            /**
             * Encodes the specified GameSaveReply message. Does not implicitly {@link account.v1.GameSaveReply.verify|verify} messages.
             * @param message GameSaveReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IGameSaveReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GameSaveReply message, length delimited. Does not implicitly {@link account.v1.GameSaveReply.verify|verify} messages.
             * @param message GameSaveReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IGameSaveReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GameSaveReply message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GameSaveReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.GameSaveReply;

            /**
             * Decodes a GameSaveReply message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GameSaveReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.GameSaveReply;

            /**
             * Verifies a GameSaveReply message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GameSaveReply message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GameSaveReply
             */
            public static fromObject(object: { [k: string]: any }): account.v1.GameSaveReply;

            /**
             * Creates a plain object from a GameSaveReply message. Also converts values to other types if specified.
             * @param message GameSaveReply
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.GameSaveReply, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GameSaveReply to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GameSaveReply
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace GameSaveReply {

            /** Properties of a Data. */
            interface IData {

                /** Data save_data */
                save_data?: (Uint8Array|null);
            }

            /** Represents a Data. */
            class Data implements IData {

                /**
                 * Constructs a new Data.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: account.v1.GameSaveReply.IData);

                /** Data save_data. */
                public save_data: Uint8Array;

                /**
                 * Creates a new Data instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Data instance
                 */
                public static create(properties?: account.v1.GameSaveReply.IData): account.v1.GameSaveReply.Data;

                /**
                 * Encodes the specified Data message. Does not implicitly {@link account.v1.GameSaveReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: account.v1.GameSaveReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Data message, length delimited. Does not implicitly {@link account.v1.GameSaveReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: account.v1.GameSaveReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Data message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.GameSaveReply.Data;

                /**
                 * Decodes a Data message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.GameSaveReply.Data;

                /**
                 * Verifies a Data message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Data message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Data
                 */
                public static fromObject(object: { [k: string]: any }): account.v1.GameSaveReply.Data;

                /**
                 * Creates a plain object from a Data message. Also converts values to other types if specified.
                 * @param message Data
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: account.v1.GameSaveReply.Data, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Data to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Data
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of an AccountProfileRequest. */
        interface IAccountProfileRequest {

            /** AccountProfileRequest username */
            username?: (string|null);

            /** AccountProfileRequest nickname */
            nickname?: (string|null);

            /** AccountProfileRequest avatar */
            avatar?: (string|null);

            /** AccountProfileRequest gender */
            gender?: (number|null);

            /** AccountProfileRequest birthday */
            birthday?: (string|null);

            /** AccountProfileRequest intro */
            intro?: (string|null);
        }

        /** Represents an AccountProfileRequest. */
        class AccountProfileRequest implements IAccountProfileRequest {

            /**
             * Constructs a new AccountProfileRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IAccountProfileRequest);

            /** AccountProfileRequest username. */
            public username: string;

            /** AccountProfileRequest nickname. */
            public nickname: string;

            /** AccountProfileRequest avatar. */
            public avatar: string;

            /** AccountProfileRequest gender. */
            public gender: number;

            /** AccountProfileRequest birthday. */
            public birthday: string;

            /** AccountProfileRequest intro. */
            public intro: string;

            /**
             * Creates a new AccountProfileRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns AccountProfileRequest instance
             */
            public static create(properties?: account.v1.IAccountProfileRequest): account.v1.AccountProfileRequest;

            /**
             * Encodes the specified AccountProfileRequest message. Does not implicitly {@link account.v1.AccountProfileRequest.verify|verify} messages.
             * @param message AccountProfileRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IAccountProfileRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified AccountProfileRequest message, length delimited. Does not implicitly {@link account.v1.AccountProfileRequest.verify|verify} messages.
             * @param message AccountProfileRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IAccountProfileRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an AccountProfileRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns AccountProfileRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.AccountProfileRequest;

            /**
             * Decodes an AccountProfileRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns AccountProfileRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.AccountProfileRequest;

            /**
             * Verifies an AccountProfileRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an AccountProfileRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns AccountProfileRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.AccountProfileRequest;

            /**
             * Creates a plain object from an AccountProfileRequest message. Also converts values to other types if specified.
             * @param message AccountProfileRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.AccountProfileRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this AccountProfileRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for AccountProfileRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an UpdateUserRequest. */
        interface IUpdateUserRequest {

            /** UpdateUserRequest user_id */
            user_id?: (number|Long|null);

            /** UpdateUserRequest nickname */
            nickname?: (string|null);

            /** UpdateUserRequest avatar */
            avatar?: (string|null);

            /** UpdateUserRequest feature */
            feature?: (Uint8Array|null);
        }

        /** Represents an UpdateUserRequest. */
        class UpdateUserRequest implements IUpdateUserRequest {

            /**
             * Constructs a new UpdateUserRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IUpdateUserRequest);

            /** UpdateUserRequest user_id. */
            public user_id: (number|Long);

            /** UpdateUserRequest nickname. */
            public nickname: string;

            /** UpdateUserRequest avatar. */
            public avatar: string;

            /** UpdateUserRequest feature. */
            public feature: Uint8Array;

            /**
             * Creates a new UpdateUserRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns UpdateUserRequest instance
             */
            public static create(properties?: account.v1.IUpdateUserRequest): account.v1.UpdateUserRequest;

            /**
             * Encodes the specified UpdateUserRequest message. Does not implicitly {@link account.v1.UpdateUserRequest.verify|verify} messages.
             * @param message UpdateUserRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IUpdateUserRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified UpdateUserRequest message, length delimited. Does not implicitly {@link account.v1.UpdateUserRequest.verify|verify} messages.
             * @param message UpdateUserRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IUpdateUserRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an UpdateUserRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns UpdateUserRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.UpdateUserRequest;

            /**
             * Decodes an UpdateUserRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns UpdateUserRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.UpdateUserRequest;

            /**
             * Verifies an UpdateUserRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an UpdateUserRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns UpdateUserRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.UpdateUserRequest;

            /**
             * Creates a plain object from an UpdateUserRequest message. Also converts values to other types if specified.
             * @param message UpdateUserRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.UpdateUserRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this UpdateUserRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for UpdateUserRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a DelUserRequest. */
        interface IDelUserRequest {

            /** DelUserRequest user_id */
            user_id?: (number|Long|null);
        }

        /** Represents a DelUserRequest. */
        class DelUserRequest implements IDelUserRequest {

            /**
             * Constructs a new DelUserRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IDelUserRequest);

            /** DelUserRequest user_id. */
            public user_id: (number|Long);

            /**
             * Creates a new DelUserRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns DelUserRequest instance
             */
            public static create(properties?: account.v1.IDelUserRequest): account.v1.DelUserRequest;

            /**
             * Encodes the specified DelUserRequest message. Does not implicitly {@link account.v1.DelUserRequest.verify|verify} messages.
             * @param message DelUserRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IDelUserRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified DelUserRequest message, length delimited. Does not implicitly {@link account.v1.DelUserRequest.verify|verify} messages.
             * @param message DelUserRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IDelUserRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a DelUserRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns DelUserRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.DelUserRequest;

            /**
             * Decodes a DelUserRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns DelUserRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.DelUserRequest;

            /**
             * Verifies a DelUserRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a DelUserRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns DelUserRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.DelUserRequest;

            /**
             * Creates a plain object from a DelUserRequest message. Also converts values to other types if specified.
             * @param message DelUserRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.DelUserRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this DelUserRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for DelUserRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GameRankRequest. */
        interface IGameRankRequest {

            /** GameRankRequest app_id */
            app_id?: (number|null);

            /** GameRankRequest type */
            type?: (string|null);

            /** GameRankRequest round */
            round?: (number|null);

            /** GameRankRequest start */
            start?: (number|Long|null);

            /** GameRankRequest count */
            count?: (number|Long|null);

            /** GameRankRequest user_id */
            user_id?: (number|Long|null);
        }

        /** Represents a GameRankRequest. */
        class GameRankRequest implements IGameRankRequest {

            /**
             * Constructs a new GameRankRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IGameRankRequest);

            /** GameRankRequest app_id. */
            public app_id: number;

            /** GameRankRequest type. */
            public type: string;

            /** GameRankRequest round. */
            public round: number;

            /** GameRankRequest start. */
            public start: (number|Long);

            /** GameRankRequest count. */
            public count: (number|Long);

            /** GameRankRequest user_id. */
            public user_id: (number|Long);

            /**
             * Creates a new GameRankRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GameRankRequest instance
             */
            public static create(properties?: account.v1.IGameRankRequest): account.v1.GameRankRequest;

            /**
             * Encodes the specified GameRankRequest message. Does not implicitly {@link account.v1.GameRankRequest.verify|verify} messages.
             * @param message GameRankRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IGameRankRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GameRankRequest message, length delimited. Does not implicitly {@link account.v1.GameRankRequest.verify|verify} messages.
             * @param message GameRankRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IGameRankRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GameRankRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GameRankRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.GameRankRequest;

            /**
             * Decodes a GameRankRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GameRankRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.GameRankRequest;

            /**
             * Verifies a GameRankRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GameRankRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GameRankRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.GameRankRequest;

            /**
             * Creates a plain object from a GameRankRequest message. Also converts values to other types if specified.
             * @param message GameRankRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.GameRankRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GameRankRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GameRankRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RankInfo. */
        interface IRankInfo {

            /** RankInfo rank */
            rank?: (number|Long|null);

            /** RankInfo score */
            score?: (number|null);

            /** RankInfo user_id */
            user_id?: (number|Long|null);
        }

        /** Represents a RankInfo. */
        class RankInfo implements IRankInfo {

            /**
             * Constructs a new RankInfo.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IRankInfo);

            /** RankInfo rank. */
            public rank: (number|Long);

            /** RankInfo score. */
            public score: number;

            /** RankInfo user_id. */
            public user_id: (number|Long);

            /**
             * Creates a new RankInfo instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RankInfo instance
             */
            public static create(properties?: account.v1.IRankInfo): account.v1.RankInfo;

            /**
             * Encodes the specified RankInfo message. Does not implicitly {@link account.v1.RankInfo.verify|verify} messages.
             * @param message RankInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IRankInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RankInfo message, length delimited. Does not implicitly {@link account.v1.RankInfo.verify|verify} messages.
             * @param message RankInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IRankInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RankInfo message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RankInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.RankInfo;

            /**
             * Decodes a RankInfo message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RankInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.RankInfo;

            /**
             * Verifies a RankInfo message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RankInfo message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RankInfo
             */
            public static fromObject(object: { [k: string]: any }): account.v1.RankInfo;

            /**
             * Creates a plain object from a RankInfo message. Also converts values to other types if specified.
             * @param message RankInfo
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.RankInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RankInfo to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RankInfo
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GameRankReply. */
        interface IGameRankReply {

            /** GameRankReply code */
            code?: (number|null);

            /** GameRankReply reason */
            reason?: (string|null);

            /** GameRankReply message */
            message?: (string|null);

            /** GameRankReply data */
            data?: (account.v1.GameRankReply.IData|null);
        }

        /** Represents a GameRankReply. */
        class GameRankReply implements IGameRankReply {

            /**
             * Constructs a new GameRankReply.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IGameRankReply);

            /** GameRankReply code. */
            public code: number;

            /** GameRankReply reason. */
            public reason: string;

            /** GameRankReply message. */
            public message: string;

            /** GameRankReply data. */
            public data?: (account.v1.GameRankReply.IData|null);

            /**
             * Creates a new GameRankReply instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GameRankReply instance
             */
            public static create(properties?: account.v1.IGameRankReply): account.v1.GameRankReply;

            /**
             * Encodes the specified GameRankReply message. Does not implicitly {@link account.v1.GameRankReply.verify|verify} messages.
             * @param message GameRankReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IGameRankReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GameRankReply message, length delimited. Does not implicitly {@link account.v1.GameRankReply.verify|verify} messages.
             * @param message GameRankReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IGameRankReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GameRankReply message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GameRankReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.GameRankReply;

            /**
             * Decodes a GameRankReply message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GameRankReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.GameRankReply;

            /**
             * Verifies a GameRankReply message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GameRankReply message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GameRankReply
             */
            public static fromObject(object: { [k: string]: any }): account.v1.GameRankReply;

            /**
             * Creates a plain object from a GameRankReply message. Also converts values to other types if specified.
             * @param message GameRankReply
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.GameRankReply, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GameRankReply to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GameRankReply
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace GameRankReply {

            /** Properties of a Data. */
            interface IData {

                /** Data list */
                list?: (account.v1.IRankInfo[]|null);

                /** Data size */
                size?: (number|Long|null);

                /** Data user_rank */
                user_rank?: (account.v1.IRankInfo|null);
            }

            /** Represents a Data. */
            class Data implements IData {

                /**
                 * Constructs a new Data.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: account.v1.GameRankReply.IData);

                /** Data list. */
                public list: account.v1.IRankInfo[];

                /** Data size. */
                public size: (number|Long);

                /** Data user_rank. */
                public user_rank?: (account.v1.IRankInfo|null);

                /**
                 * Creates a new Data instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Data instance
                 */
                public static create(properties?: account.v1.GameRankReply.IData): account.v1.GameRankReply.Data;

                /**
                 * Encodes the specified Data message. Does not implicitly {@link account.v1.GameRankReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: account.v1.GameRankReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Data message, length delimited. Does not implicitly {@link account.v1.GameRankReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: account.v1.GameRankReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Data message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.GameRankReply.Data;

                /**
                 * Decodes a Data message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.GameRankReply.Data;

                /**
                 * Verifies a Data message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Data message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Data
                 */
                public static fromObject(object: { [k: string]: any }): account.v1.GameRankReply.Data;

                /**
                 * Creates a plain object from a Data message. Also converts values to other types if specified.
                 * @param message Data
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: account.v1.GameRankReply.Data, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Data to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Data
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a ResVer. */
        interface IResVer {

            /** ResVer id */
            id?: (number|null);

            /** ResVer ver */
            ver?: (number|null);
        }

        /** Represents a ResVer. */
        class ResVer implements IResVer {

            /**
             * Constructs a new ResVer.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IResVer);

            /** ResVer id. */
            public id: number;

            /** ResVer ver. */
            public ver: number;

            /**
             * Creates a new ResVer instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ResVer instance
             */
            public static create(properties?: account.v1.IResVer): account.v1.ResVer;

            /**
             * Encodes the specified ResVer message. Does not implicitly {@link account.v1.ResVer.verify|verify} messages.
             * @param message ResVer message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IResVer, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ResVer message, length delimited. Does not implicitly {@link account.v1.ResVer.verify|verify} messages.
             * @param message ResVer message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IResVer, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ResVer message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ResVer
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.ResVer;

            /**
             * Decodes a ResVer message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ResVer
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.ResVer;

            /**
             * Verifies a ResVer message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ResVer message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ResVer
             */
            public static fromObject(object: { [k: string]: any }): account.v1.ResVer;

            /**
             * Creates a plain object from a ResVer message. Also converts values to other types if specified.
             * @param message ResVer
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.ResVer, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ResVer to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ResVer
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an UpgradeData. */
        interface IUpgradeData {

            /** UpgradeData ver */
            ver?: (number|null);

            /** UpgradeData type */
            type?: (number|null);

            /** UpgradeData url */
            url?: (string|null);

            /** UpgradeData desc */
            desc?: (string|null);
        }

        /** Represents an UpgradeData. */
        class UpgradeData implements IUpgradeData {

            /**
             * Constructs a new UpgradeData.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IUpgradeData);

            /** UpgradeData ver. */
            public ver: number;

            /** UpgradeData type. */
            public type: number;

            /** UpgradeData url. */
            public url: string;

            /** UpgradeData desc. */
            public desc: string;

            /**
             * Creates a new UpgradeData instance using the specified properties.
             * @param [properties] Properties to set
             * @returns UpgradeData instance
             */
            public static create(properties?: account.v1.IUpgradeData): account.v1.UpgradeData;

            /**
             * Encodes the specified UpgradeData message. Does not implicitly {@link account.v1.UpgradeData.verify|verify} messages.
             * @param message UpgradeData message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IUpgradeData, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified UpgradeData message, length delimited. Does not implicitly {@link account.v1.UpgradeData.verify|verify} messages.
             * @param message UpgradeData message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IUpgradeData, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an UpgradeData message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns UpgradeData
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.UpgradeData;

            /**
             * Decodes an UpgradeData message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns UpgradeData
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.UpgradeData;

            /**
             * Verifies an UpgradeData message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an UpgradeData message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns UpgradeData
             */
            public static fromObject(object: { [k: string]: any }): account.v1.UpgradeData;

            /**
             * Creates a plain object from an UpgradeData message. Also converts values to other types if specified.
             * @param message UpgradeData
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.UpgradeData, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this UpgradeData to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for UpgradeData
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ConfigReply. */
        interface IConfigReply {

            /** ConfigReply code */
            code?: (number|null);

            /** ConfigReply reason */
            reason?: (string|null);

            /** ConfigReply message */
            message?: (string|null);

            /** ConfigReply data */
            data?: (account.v1.ConfigReply.IData|null);
        }

        /** Represents a ConfigReply. */
        class ConfigReply implements IConfigReply {

            /**
             * Constructs a new ConfigReply.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IConfigReply);

            /** ConfigReply code. */
            public code: number;

            /** ConfigReply reason. */
            public reason: string;

            /** ConfigReply message. */
            public message: string;

            /** ConfigReply data. */
            public data?: (account.v1.ConfigReply.IData|null);

            /**
             * Creates a new ConfigReply instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ConfigReply instance
             */
            public static create(properties?: account.v1.IConfigReply): account.v1.ConfigReply;

            /**
             * Encodes the specified ConfigReply message. Does not implicitly {@link account.v1.ConfigReply.verify|verify} messages.
             * @param message ConfigReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IConfigReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ConfigReply message, length delimited. Does not implicitly {@link account.v1.ConfigReply.verify|verify} messages.
             * @param message ConfigReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IConfigReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ConfigReply message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ConfigReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.ConfigReply;

            /**
             * Decodes a ConfigReply message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ConfigReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.ConfigReply;

            /**
             * Verifies a ConfigReply message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ConfigReply message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ConfigReply
             */
            public static fromObject(object: { [k: string]: any }): account.v1.ConfigReply;

            /**
             * Creates a plain object from a ConfigReply message. Also converts values to other types if specified.
             * @param message ConfigReply
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.ConfigReply, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ConfigReply to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ConfigReply
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace ConfigReply {

            /** Properties of a Data. */
            interface IData {

                /** Data tm */
                tm?: (number|Long|null);

                /** Data c */
                c?: ({ [k: string]: string }|null);

                /** Data res_ver */
                res_ver?: ({ [k: string]: account.v1.IResVer }|null);

                /** Data upgrade */
                upgrade?: (account.v1.IUpgradeData|null);
            }

            /** Represents a Data. */
            class Data implements IData {

                /**
                 * Constructs a new Data.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: account.v1.ConfigReply.IData);

                /** Data tm. */
                public tm: (number|Long);

                /** Data c. */
                public c: { [k: string]: string };

                /** Data res_ver. */
                public res_ver: { [k: string]: account.v1.IResVer };

                /** Data upgrade. */
                public upgrade?: (account.v1.IUpgradeData|null);

                /**
                 * Creates a new Data instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Data instance
                 */
                public static create(properties?: account.v1.ConfigReply.IData): account.v1.ConfigReply.Data;

                /**
                 * Encodes the specified Data message. Does not implicitly {@link account.v1.ConfigReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: account.v1.ConfigReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Data message, length delimited. Does not implicitly {@link account.v1.ConfigReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: account.v1.ConfigReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Data message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.ConfigReply.Data;

                /**
                 * Decodes a Data message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.ConfigReply.Data;

                /**
                 * Verifies a Data message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Data message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Data
                 */
                public static fromObject(object: { [k: string]: any }): account.v1.ConfigReply.Data;

                /**
                 * Creates a plain object from a Data message. Also converts values to other types if specified.
                 * @param message Data
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: account.v1.ConfigReply.Data, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Data to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Data
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a ResInfoRequest. */
        interface IResInfoRequest {

            /** ResInfoRequest ids */
            ids?: (number[]|null);
        }

        /** Represents a ResInfoRequest. */
        class ResInfoRequest implements IResInfoRequest {

            /**
             * Constructs a new ResInfoRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IResInfoRequest);

            /** ResInfoRequest ids. */
            public ids: number[];

            /**
             * Creates a new ResInfoRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ResInfoRequest instance
             */
            public static create(properties?: account.v1.IResInfoRequest): account.v1.ResInfoRequest;

            /**
             * Encodes the specified ResInfoRequest message. Does not implicitly {@link account.v1.ResInfoRequest.verify|verify} messages.
             * @param message ResInfoRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IResInfoRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ResInfoRequest message, length delimited. Does not implicitly {@link account.v1.ResInfoRequest.verify|verify} messages.
             * @param message ResInfoRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IResInfoRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ResInfoRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ResInfoRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.ResInfoRequest;

            /**
             * Decodes a ResInfoRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ResInfoRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.ResInfoRequest;

            /**
             * Verifies a ResInfoRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ResInfoRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ResInfoRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.ResInfoRequest;

            /**
             * Creates a plain object from a ResInfoRequest message. Also converts values to other types if specified.
             * @param message ResInfoRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.ResInfoRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ResInfoRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ResInfoRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ResInfo. */
        interface IResInfo {

            /** ResInfo id */
            id?: (number|null);

            /** ResInfo key */
            key?: (string|null);

            /** ResInfo ver */
            ver?: (number|null);

            /** ResInfo url */
            url?: (string|null);
        }

        /** Represents a ResInfo. */
        class ResInfo implements IResInfo {

            /**
             * Constructs a new ResInfo.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IResInfo);

            /** ResInfo id. */
            public id: number;

            /** ResInfo key. */
            public key: string;

            /** ResInfo ver. */
            public ver: number;

            /** ResInfo url. */
            public url: string;

            /**
             * Creates a new ResInfo instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ResInfo instance
             */
            public static create(properties?: account.v1.IResInfo): account.v1.ResInfo;

            /**
             * Encodes the specified ResInfo message. Does not implicitly {@link account.v1.ResInfo.verify|verify} messages.
             * @param message ResInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IResInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ResInfo message, length delimited. Does not implicitly {@link account.v1.ResInfo.verify|verify} messages.
             * @param message ResInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IResInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ResInfo message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ResInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.ResInfo;

            /**
             * Decodes a ResInfo message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ResInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.ResInfo;

            /**
             * Verifies a ResInfo message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ResInfo message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ResInfo
             */
            public static fromObject(object: { [k: string]: any }): account.v1.ResInfo;

            /**
             * Creates a plain object from a ResInfo message. Also converts values to other types if specified.
             * @param message ResInfo
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.ResInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ResInfo to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ResInfo
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ResInfoReply. */
        interface IResInfoReply {

            /** ResInfoReply code */
            code?: (number|null);

            /** ResInfoReply reason */
            reason?: (string|null);

            /** ResInfoReply message */
            message?: (string|null);

            /** ResInfoReply data */
            data?: (account.v1.ResInfoReply.IData|null);
        }

        /** Represents a ResInfoReply. */
        class ResInfoReply implements IResInfoReply {

            /**
             * Constructs a new ResInfoReply.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IResInfoReply);

            /** ResInfoReply code. */
            public code: number;

            /** ResInfoReply reason. */
            public reason: string;

            /** ResInfoReply message. */
            public message: string;

            /** ResInfoReply data. */
            public data?: (account.v1.ResInfoReply.IData|null);

            /**
             * Creates a new ResInfoReply instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ResInfoReply instance
             */
            public static create(properties?: account.v1.IResInfoReply): account.v1.ResInfoReply;

            /**
             * Encodes the specified ResInfoReply message. Does not implicitly {@link account.v1.ResInfoReply.verify|verify} messages.
             * @param message ResInfoReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IResInfoReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ResInfoReply message, length delimited. Does not implicitly {@link account.v1.ResInfoReply.verify|verify} messages.
             * @param message ResInfoReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IResInfoReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ResInfoReply message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ResInfoReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.ResInfoReply;

            /**
             * Decodes a ResInfoReply message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ResInfoReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.ResInfoReply;

            /**
             * Verifies a ResInfoReply message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ResInfoReply message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ResInfoReply
             */
            public static fromObject(object: { [k: string]: any }): account.v1.ResInfoReply;

            /**
             * Creates a plain object from a ResInfoReply message. Also converts values to other types if specified.
             * @param message ResInfoReply
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.ResInfoReply, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ResInfoReply to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ResInfoReply
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace ResInfoReply {

            /** Properties of a Data. */
            interface IData {

                /** Data list */
                list?: (account.v1.IResInfo[]|null);
            }

            /** Represents a Data. */
            class Data implements IData {

                /**
                 * Constructs a new Data.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: account.v1.ResInfoReply.IData);

                /** Data list. */
                public list: account.v1.IResInfo[];

                /**
                 * Creates a new Data instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Data instance
                 */
                public static create(properties?: account.v1.ResInfoReply.IData): account.v1.ResInfoReply.Data;

                /**
                 * Encodes the specified Data message. Does not implicitly {@link account.v1.ResInfoReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: account.v1.ResInfoReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Data message, length delimited. Does not implicitly {@link account.v1.ResInfoReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: account.v1.ResInfoReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Data message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.ResInfoReply.Data;

                /**
                 * Decodes a Data message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.ResInfoReply.Data;

                /**
                 * Verifies a Data message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Data message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Data
                 */
                public static fromObject(object: { [k: string]: any }): account.v1.ResInfoReply.Data;

                /**
                 * Creates a plain object from a Data message. Also converts values to other types if specified.
                 * @param message Data
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: account.v1.ResInfoReply.Data, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Data to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Data
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a UserInfoRequest. */
        interface IUserInfoRequest {

            /** UserInfoRequest user_ids */
            user_ids?: ((number|Long)[]|null);
        }

        /** Represents a UserInfoRequest. */
        class UserInfoRequest implements IUserInfoRequest {

            /**
             * Constructs a new UserInfoRequest.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IUserInfoRequest);

            /** UserInfoRequest user_ids. */
            public user_ids: (number|Long)[];

            /**
             * Creates a new UserInfoRequest instance using the specified properties.
             * @param [properties] Properties to set
             * @returns UserInfoRequest instance
             */
            public static create(properties?: account.v1.IUserInfoRequest): account.v1.UserInfoRequest;

            /**
             * Encodes the specified UserInfoRequest message. Does not implicitly {@link account.v1.UserInfoRequest.verify|verify} messages.
             * @param message UserInfoRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IUserInfoRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified UserInfoRequest message, length delimited. Does not implicitly {@link account.v1.UserInfoRequest.verify|verify} messages.
             * @param message UserInfoRequest message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IUserInfoRequest, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a UserInfoRequest message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns UserInfoRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.UserInfoRequest;

            /**
             * Decodes a UserInfoRequest message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns UserInfoRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.UserInfoRequest;

            /**
             * Verifies a UserInfoRequest message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a UserInfoRequest message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns UserInfoRequest
             */
            public static fromObject(object: { [k: string]: any }): account.v1.UserInfoRequest;

            /**
             * Creates a plain object from a UserInfoRequest message. Also converts values to other types if specified.
             * @param message UserInfoRequest
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.UserInfoRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this UserInfoRequest to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for UserInfoRequest
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a UserListItem. */
        interface IUserListItem {

            /** UserListItem user_id */
            user_id?: (number|Long|null);

            /** UserListItem nickname */
            nickname?: (string|null);

            /** UserListItem avatar */
            avatar?: (string|null);

            /** UserListItem feature */
            feature?: (Uint8Array|null);
        }

        /** Represents a UserListItem. */
        class UserListItem implements IUserListItem {

            /**
             * Constructs a new UserListItem.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IUserListItem);

            /** UserListItem user_id. */
            public user_id: (number|Long);

            /** UserListItem nickname. */
            public nickname: string;

            /** UserListItem avatar. */
            public avatar: string;

            /** UserListItem feature. */
            public feature: Uint8Array;

            /**
             * Creates a new UserListItem instance using the specified properties.
             * @param [properties] Properties to set
             * @returns UserListItem instance
             */
            public static create(properties?: account.v1.IUserListItem): account.v1.UserListItem;

            /**
             * Encodes the specified UserListItem message. Does not implicitly {@link account.v1.UserListItem.verify|verify} messages.
             * @param message UserListItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IUserListItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified UserListItem message, length delimited. Does not implicitly {@link account.v1.UserListItem.verify|verify} messages.
             * @param message UserListItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IUserListItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a UserListItem message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns UserListItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.UserListItem;

            /**
             * Decodes a UserListItem message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns UserListItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.UserListItem;

            /**
             * Verifies a UserListItem message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a UserListItem message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns UserListItem
             */
            public static fromObject(object: { [k: string]: any }): account.v1.UserListItem;

            /**
             * Creates a plain object from a UserListItem message. Also converts values to other types if specified.
             * @param message UserListItem
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.UserListItem, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this UserListItem to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for UserListItem
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a UserInfoReply. */
        interface IUserInfoReply {

            /** UserInfoReply code */
            code?: (number|null);

            /** UserInfoReply reason */
            reason?: (string|null);

            /** UserInfoReply message */
            message?: (string|null);

            /** UserInfoReply data */
            data?: (account.v1.UserInfoReply.IData|null);
        }

        /** Represents a UserInfoReply. */
        class UserInfoReply implements IUserInfoReply {

            /**
             * Constructs a new UserInfoReply.
             * @param [properties] Properties to set
             */
            constructor(properties?: account.v1.IUserInfoReply);

            /** UserInfoReply code. */
            public code: number;

            /** UserInfoReply reason. */
            public reason: string;

            /** UserInfoReply message. */
            public message: string;

            /** UserInfoReply data. */
            public data?: (account.v1.UserInfoReply.IData|null);

            /**
             * Creates a new UserInfoReply instance using the specified properties.
             * @param [properties] Properties to set
             * @returns UserInfoReply instance
             */
            public static create(properties?: account.v1.IUserInfoReply): account.v1.UserInfoReply;

            /**
             * Encodes the specified UserInfoReply message. Does not implicitly {@link account.v1.UserInfoReply.verify|verify} messages.
             * @param message UserInfoReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: account.v1.IUserInfoReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified UserInfoReply message, length delimited. Does not implicitly {@link account.v1.UserInfoReply.verify|verify} messages.
             * @param message UserInfoReply message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: account.v1.IUserInfoReply, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a UserInfoReply message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns UserInfoReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.UserInfoReply;

            /**
             * Decodes a UserInfoReply message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns UserInfoReply
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.UserInfoReply;

            /**
             * Verifies a UserInfoReply message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a UserInfoReply message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns UserInfoReply
             */
            public static fromObject(object: { [k: string]: any }): account.v1.UserInfoReply;

            /**
             * Creates a plain object from a UserInfoReply message. Also converts values to other types if specified.
             * @param message UserInfoReply
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: account.v1.UserInfoReply, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this UserInfoReply to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for UserInfoReply
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace UserInfoReply {

            /** Properties of a Data. */
            interface IData {

                /** Data list */
                list?: (account.v1.IUserListItem[]|null);
            }

            /** Represents a Data. */
            class Data implements IData {

                /**
                 * Constructs a new Data.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: account.v1.UserInfoReply.IData);

                /** Data list. */
                public list: account.v1.IUserListItem[];

                /**
                 * Creates a new Data instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Data instance
                 */
                public static create(properties?: account.v1.UserInfoReply.IData): account.v1.UserInfoReply.Data;

                /**
                 * Encodes the specified Data message. Does not implicitly {@link account.v1.UserInfoReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: account.v1.UserInfoReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Data message, length delimited. Does not implicitly {@link account.v1.UserInfoReply.Data.verify|verify} messages.
                 * @param message Data message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: account.v1.UserInfoReply.IData, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Data message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): account.v1.UserInfoReply.Data;

                /**
                 * Decodes a Data message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Data
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): account.v1.UserInfoReply.Data;

                /**
                 * Verifies a Data message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Data message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Data
                 */
                public static fromObject(object: { [k: string]: any }): account.v1.UserInfoReply.Data;

                /**
                 * Creates a plain object from a Data message. Also converts values to other types if specified.
                 * @param message Data
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: account.v1.UserInfoReply.Data, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Data to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Data
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }
    }
}

/** Namespace validate. */
export namespace validate {

    /** Properties of a FieldRules. */
    interface IFieldRules {

        /** FieldRules message */
        message?: (validate.IMessageRules|null);

        /** FieldRules float */
        float?: (validate.IFloatRules|null);

        /** FieldRules double */
        double?: (validate.IDoubleRules|null);

        /** FieldRules int32 */
        int32?: (validate.IInt32Rules|null);

        /** FieldRules int64 */
        int64?: (validate.IInt64Rules|null);

        /** FieldRules uint32 */
        uint32?: (validate.IUInt32Rules|null);

        /** FieldRules uint64 */
        uint64?: (validate.IUInt64Rules|null);

        /** FieldRules sint32 */
        sint32?: (validate.ISInt32Rules|null);

        /** FieldRules sint64 */
        sint64?: (validate.ISInt64Rules|null);

        /** FieldRules fixed32 */
        fixed32?: (validate.IFixed32Rules|null);

        /** FieldRules fixed64 */
        fixed64?: (validate.IFixed64Rules|null);

        /** FieldRules sfixed32 */
        sfixed32?: (validate.ISFixed32Rules|null);

        /** FieldRules sfixed64 */
        sfixed64?: (validate.ISFixed64Rules|null);

        /** FieldRules bool */
        bool?: (validate.IBoolRules|null);

        /** FieldRules string */
        string?: (validate.IStringRules|null);

        /** FieldRules bytes */
        bytes?: (validate.IBytesRules|null);

        /** FieldRules enum */
        "enum"?: (validate.IEnumRules|null);

        /** FieldRules repeated */
        repeated?: (validate.IRepeatedRules|null);

        /** FieldRules map */
        map?: (validate.IMapRules|null);

        /** FieldRules any */
        any?: (validate.IAnyRules|null);

        /** FieldRules duration */
        duration?: (validate.IDurationRules|null);

        /** FieldRules timestamp */
        timestamp?: (validate.ITimestampRules|null);
    }

    /** Represents a FieldRules. */
    class FieldRules implements IFieldRules {

        /**
         * Constructs a new FieldRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IFieldRules);

        /** FieldRules message. */
        public message?: (validate.IMessageRules|null);

        /** FieldRules float. */
        public float?: (validate.IFloatRules|null);

        /** FieldRules double. */
        public double?: (validate.IDoubleRules|null);

        /** FieldRules int32. */
        public int32?: (validate.IInt32Rules|null);

        /** FieldRules int64. */
        public int64?: (validate.IInt64Rules|null);

        /** FieldRules uint32. */
        public uint32?: (validate.IUInt32Rules|null);

        /** FieldRules uint64. */
        public uint64?: (validate.IUInt64Rules|null);

        /** FieldRules sint32. */
        public sint32?: (validate.ISInt32Rules|null);

        /** FieldRules sint64. */
        public sint64?: (validate.ISInt64Rules|null);

        /** FieldRules fixed32. */
        public fixed32?: (validate.IFixed32Rules|null);

        /** FieldRules fixed64. */
        public fixed64?: (validate.IFixed64Rules|null);

        /** FieldRules sfixed32. */
        public sfixed32?: (validate.ISFixed32Rules|null);

        /** FieldRules sfixed64. */
        public sfixed64?: (validate.ISFixed64Rules|null);

        /** FieldRules bool. */
        public bool?: (validate.IBoolRules|null);

        /** FieldRules string. */
        public string?: (validate.IStringRules|null);

        /** FieldRules bytes. */
        public bytes?: (validate.IBytesRules|null);

        /** FieldRules enum. */
        public enum?: (validate.IEnumRules|null);

        /** FieldRules repeated. */
        public repeated?: (validate.IRepeatedRules|null);

        /** FieldRules map. */
        public map?: (validate.IMapRules|null);

        /** FieldRules any. */
        public any?: (validate.IAnyRules|null);

        /** FieldRules duration. */
        public duration?: (validate.IDurationRules|null);

        /** FieldRules timestamp. */
        public timestamp?: (validate.ITimestampRules|null);

        /** FieldRules type. */
        public type?: ("float"|"double"|"int32"|"int64"|"uint32"|"uint64"|"sint32"|"sint64"|"fixed32"|"fixed64"|"sfixed32"|"sfixed64"|"bool"|"string"|"bytes"|"enum"|"repeated"|"map"|"any"|"duration"|"timestamp");

        /**
         * Creates a new FieldRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FieldRules instance
         */
        public static create(properties?: validate.IFieldRules): validate.FieldRules;

        /**
         * Encodes the specified FieldRules message. Does not implicitly {@link validate.FieldRules.verify|verify} messages.
         * @param message FieldRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IFieldRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified FieldRules message, length delimited. Does not implicitly {@link validate.FieldRules.verify|verify} messages.
         * @param message FieldRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IFieldRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FieldRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FieldRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.FieldRules;

        /**
         * Decodes a FieldRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FieldRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.FieldRules;

        /**
         * Verifies a FieldRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a FieldRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns FieldRules
         */
        public static fromObject(object: { [k: string]: any }): validate.FieldRules;

        /**
         * Creates a plain object from a FieldRules message. Also converts values to other types if specified.
         * @param message FieldRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.FieldRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this FieldRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for FieldRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FloatRules. */
    interface IFloatRules {

        /** FloatRules const */
        "const"?: (number|null);

        /** FloatRules lt */
        lt?: (number|null);

        /** FloatRules lte */
        lte?: (number|null);

        /** FloatRules gt */
        gt?: (number|null);

        /** FloatRules gte */
        gte?: (number|null);

        /** FloatRules in */
        "in"?: (number[]|null);

        /** FloatRules not_in */
        not_in?: (number[]|null);

        /** FloatRules ignore_empty */
        ignore_empty?: (boolean|null);
    }

    /** Represents a FloatRules. */
    class FloatRules implements IFloatRules {

        /**
         * Constructs a new FloatRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IFloatRules);

        /** FloatRules const. */
        public const: number;

        /** FloatRules lt. */
        public lt: number;

        /** FloatRules lte. */
        public lte: number;

        /** FloatRules gt. */
        public gt: number;

        /** FloatRules gte. */
        public gte: number;

        /** FloatRules in. */
        public in: number[];

        /** FloatRules not_in. */
        public not_in: number[];

        /** FloatRules ignore_empty. */
        public ignore_empty: boolean;

        /**
         * Creates a new FloatRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FloatRules instance
         */
        public static create(properties?: validate.IFloatRules): validate.FloatRules;

        /**
         * Encodes the specified FloatRules message. Does not implicitly {@link validate.FloatRules.verify|verify} messages.
         * @param message FloatRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IFloatRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified FloatRules message, length delimited. Does not implicitly {@link validate.FloatRules.verify|verify} messages.
         * @param message FloatRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IFloatRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FloatRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FloatRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.FloatRules;

        /**
         * Decodes a FloatRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FloatRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.FloatRules;

        /**
         * Verifies a FloatRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a FloatRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns FloatRules
         */
        public static fromObject(object: { [k: string]: any }): validate.FloatRules;

        /**
         * Creates a plain object from a FloatRules message. Also converts values to other types if specified.
         * @param message FloatRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.FloatRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this FloatRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for FloatRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a DoubleRules. */
    interface IDoubleRules {

        /** DoubleRules const */
        "const"?: (number|null);

        /** DoubleRules lt */
        lt?: (number|null);

        /** DoubleRules lte */
        lte?: (number|null);

        /** DoubleRules gt */
        gt?: (number|null);

        /** DoubleRules gte */
        gte?: (number|null);

        /** DoubleRules in */
        "in"?: (number[]|null);

        /** DoubleRules not_in */
        not_in?: (number[]|null);

        /** DoubleRules ignore_empty */
        ignore_empty?: (boolean|null);
    }

    /** Represents a DoubleRules. */
    class DoubleRules implements IDoubleRules {

        /**
         * Constructs a new DoubleRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IDoubleRules);

        /** DoubleRules const. */
        public const: number;

        /** DoubleRules lt. */
        public lt: number;

        /** DoubleRules lte. */
        public lte: number;

        /** DoubleRules gt. */
        public gt: number;

        /** DoubleRules gte. */
        public gte: number;

        /** DoubleRules in. */
        public in: number[];

        /** DoubleRules not_in. */
        public not_in: number[];

        /** DoubleRules ignore_empty. */
        public ignore_empty: boolean;

        /**
         * Creates a new DoubleRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DoubleRules instance
         */
        public static create(properties?: validate.IDoubleRules): validate.DoubleRules;

        /**
         * Encodes the specified DoubleRules message. Does not implicitly {@link validate.DoubleRules.verify|verify} messages.
         * @param message DoubleRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IDoubleRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified DoubleRules message, length delimited. Does not implicitly {@link validate.DoubleRules.verify|verify} messages.
         * @param message DoubleRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IDoubleRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a DoubleRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DoubleRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.DoubleRules;

        /**
         * Decodes a DoubleRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DoubleRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.DoubleRules;

        /**
         * Verifies a DoubleRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a DoubleRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns DoubleRules
         */
        public static fromObject(object: { [k: string]: any }): validate.DoubleRules;

        /**
         * Creates a plain object from a DoubleRules message. Also converts values to other types if specified.
         * @param message DoubleRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.DoubleRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this DoubleRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for DoubleRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an Int32Rules. */
    interface IInt32Rules {

        /** Int32Rules const */
        "const"?: (number|null);

        /** Int32Rules lt */
        lt?: (number|null);

        /** Int32Rules lte */
        lte?: (number|null);

        /** Int32Rules gt */
        gt?: (number|null);

        /** Int32Rules gte */
        gte?: (number|null);

        /** Int32Rules in */
        "in"?: (number[]|null);

        /** Int32Rules not_in */
        not_in?: (number[]|null);

        /** Int32Rules ignore_empty */
        ignore_empty?: (boolean|null);
    }

    /** Represents an Int32Rules. */
    class Int32Rules implements IInt32Rules {

        /**
         * Constructs a new Int32Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IInt32Rules);

        /** Int32Rules const. */
        public const: number;

        /** Int32Rules lt. */
        public lt: number;

        /** Int32Rules lte. */
        public lte: number;

        /** Int32Rules gt. */
        public gt: number;

        /** Int32Rules gte. */
        public gte: number;

        /** Int32Rules in. */
        public in: number[];

        /** Int32Rules not_in. */
        public not_in: number[];

        /** Int32Rules ignore_empty. */
        public ignore_empty: boolean;

        /**
         * Creates a new Int32Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Int32Rules instance
         */
        public static create(properties?: validate.IInt32Rules): validate.Int32Rules;

        /**
         * Encodes the specified Int32Rules message. Does not implicitly {@link validate.Int32Rules.verify|verify} messages.
         * @param message Int32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IInt32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Int32Rules message, length delimited. Does not implicitly {@link validate.Int32Rules.verify|verify} messages.
         * @param message Int32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IInt32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an Int32Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Int32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.Int32Rules;

        /**
         * Decodes an Int32Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Int32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.Int32Rules;

        /**
         * Verifies an Int32Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an Int32Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Int32Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.Int32Rules;

        /**
         * Creates a plain object from an Int32Rules message. Also converts values to other types if specified.
         * @param message Int32Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.Int32Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Int32Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for Int32Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an Int64Rules. */
    interface IInt64Rules {

        /** Int64Rules const */
        "const"?: (number|Long|null);

        /** Int64Rules lt */
        lt?: (number|Long|null);

        /** Int64Rules lte */
        lte?: (number|Long|null);

        /** Int64Rules gt */
        gt?: (number|Long|null);

        /** Int64Rules gte */
        gte?: (number|Long|null);

        /** Int64Rules in */
        "in"?: ((number|Long)[]|null);

        /** Int64Rules not_in */
        not_in?: ((number|Long)[]|null);

        /** Int64Rules ignore_empty */
        ignore_empty?: (boolean|null);
    }

    /** Represents an Int64Rules. */
    class Int64Rules implements IInt64Rules {

        /**
         * Constructs a new Int64Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IInt64Rules);

        /** Int64Rules const. */
        public const: (number|Long);

        /** Int64Rules lt. */
        public lt: (number|Long);

        /** Int64Rules lte. */
        public lte: (number|Long);

        /** Int64Rules gt. */
        public gt: (number|Long);

        /** Int64Rules gte. */
        public gte: (number|Long);

        /** Int64Rules in. */
        public in: (number|Long)[];

        /** Int64Rules not_in. */
        public not_in: (number|Long)[];

        /** Int64Rules ignore_empty. */
        public ignore_empty: boolean;

        /**
         * Creates a new Int64Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Int64Rules instance
         */
        public static create(properties?: validate.IInt64Rules): validate.Int64Rules;

        /**
         * Encodes the specified Int64Rules message. Does not implicitly {@link validate.Int64Rules.verify|verify} messages.
         * @param message Int64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IInt64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Int64Rules message, length delimited. Does not implicitly {@link validate.Int64Rules.verify|verify} messages.
         * @param message Int64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IInt64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an Int64Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Int64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.Int64Rules;

        /**
         * Decodes an Int64Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Int64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.Int64Rules;

        /**
         * Verifies an Int64Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an Int64Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Int64Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.Int64Rules;

        /**
         * Creates a plain object from an Int64Rules message. Also converts values to other types if specified.
         * @param message Int64Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.Int64Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Int64Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for Int64Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a UInt32Rules. */
    interface IUInt32Rules {

        /** UInt32Rules const */
        "const"?: (number|null);

        /** UInt32Rules lt */
        lt?: (number|null);

        /** UInt32Rules lte */
        lte?: (number|null);

        /** UInt32Rules gt */
        gt?: (number|null);

        /** UInt32Rules gte */
        gte?: (number|null);

        /** UInt32Rules in */
        "in"?: (number[]|null);

        /** UInt32Rules not_in */
        not_in?: (number[]|null);

        /** UInt32Rules ignore_empty */
        ignore_empty?: (boolean|null);
    }

    /** Represents a UInt32Rules. */
    class UInt32Rules implements IUInt32Rules {

        /**
         * Constructs a new UInt32Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IUInt32Rules);

        /** UInt32Rules const. */
        public const: number;

        /** UInt32Rules lt. */
        public lt: number;

        /** UInt32Rules lte. */
        public lte: number;

        /** UInt32Rules gt. */
        public gt: number;

        /** UInt32Rules gte. */
        public gte: number;

        /** UInt32Rules in. */
        public in: number[];

        /** UInt32Rules not_in. */
        public not_in: number[];

        /** UInt32Rules ignore_empty. */
        public ignore_empty: boolean;

        /**
         * Creates a new UInt32Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UInt32Rules instance
         */
        public static create(properties?: validate.IUInt32Rules): validate.UInt32Rules;

        /**
         * Encodes the specified UInt32Rules message. Does not implicitly {@link validate.UInt32Rules.verify|verify} messages.
         * @param message UInt32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IUInt32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified UInt32Rules message, length delimited. Does not implicitly {@link validate.UInt32Rules.verify|verify} messages.
         * @param message UInt32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IUInt32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UInt32Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UInt32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.UInt32Rules;

        /**
         * Decodes a UInt32Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UInt32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.UInt32Rules;

        /**
         * Verifies a UInt32Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a UInt32Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns UInt32Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.UInt32Rules;

        /**
         * Creates a plain object from a UInt32Rules message. Also converts values to other types if specified.
         * @param message UInt32Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.UInt32Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this UInt32Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for UInt32Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a UInt64Rules. */
    interface IUInt64Rules {

        /** UInt64Rules const */
        "const"?: (number|Long|null);

        /** UInt64Rules lt */
        lt?: (number|Long|null);

        /** UInt64Rules lte */
        lte?: (number|Long|null);

        /** UInt64Rules gt */
        gt?: (number|Long|null);

        /** UInt64Rules gte */
        gte?: (number|Long|null);

        /** UInt64Rules in */
        "in"?: ((number|Long)[]|null);

        /** UInt64Rules not_in */
        not_in?: ((number|Long)[]|null);

        /** UInt64Rules ignore_empty */
        ignore_empty?: (boolean|null);
    }

    /** Represents a UInt64Rules. */
    class UInt64Rules implements IUInt64Rules {

        /**
         * Constructs a new UInt64Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IUInt64Rules);

        /** UInt64Rules const. */
        public const: (number|Long);

        /** UInt64Rules lt. */
        public lt: (number|Long);

        /** UInt64Rules lte. */
        public lte: (number|Long);

        /** UInt64Rules gt. */
        public gt: (number|Long);

        /** UInt64Rules gte. */
        public gte: (number|Long);

        /** UInt64Rules in. */
        public in: (number|Long)[];

        /** UInt64Rules not_in. */
        public not_in: (number|Long)[];

        /** UInt64Rules ignore_empty. */
        public ignore_empty: boolean;

        /**
         * Creates a new UInt64Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns UInt64Rules instance
         */
        public static create(properties?: validate.IUInt64Rules): validate.UInt64Rules;

        /**
         * Encodes the specified UInt64Rules message. Does not implicitly {@link validate.UInt64Rules.verify|verify} messages.
         * @param message UInt64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IUInt64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified UInt64Rules message, length delimited. Does not implicitly {@link validate.UInt64Rules.verify|verify} messages.
         * @param message UInt64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IUInt64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UInt64Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns UInt64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.UInt64Rules;

        /**
         * Decodes a UInt64Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns UInt64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.UInt64Rules;

        /**
         * Verifies a UInt64Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a UInt64Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns UInt64Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.UInt64Rules;

        /**
         * Creates a plain object from a UInt64Rules message. Also converts values to other types if specified.
         * @param message UInt64Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.UInt64Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this UInt64Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for UInt64Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SInt32Rules. */
    interface ISInt32Rules {

        /** SInt32Rules const */
        "const"?: (number|null);

        /** SInt32Rules lt */
        lt?: (number|null);

        /** SInt32Rules lte */
        lte?: (number|null);

        /** SInt32Rules gt */
        gt?: (number|null);

        /** SInt32Rules gte */
        gte?: (number|null);

        /** SInt32Rules in */
        "in"?: (number[]|null);

        /** SInt32Rules not_in */
        not_in?: (number[]|null);

        /** SInt32Rules ignore_empty */
        ignore_empty?: (boolean|null);
    }

    /** Represents a SInt32Rules. */
    class SInt32Rules implements ISInt32Rules {

        /**
         * Constructs a new SInt32Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.ISInt32Rules);

        /** SInt32Rules const. */
        public const: number;

        /** SInt32Rules lt. */
        public lt: number;

        /** SInt32Rules lte. */
        public lte: number;

        /** SInt32Rules gt. */
        public gt: number;

        /** SInt32Rules gte. */
        public gte: number;

        /** SInt32Rules in. */
        public in: number[];

        /** SInt32Rules not_in. */
        public not_in: number[];

        /** SInt32Rules ignore_empty. */
        public ignore_empty: boolean;

        /**
         * Creates a new SInt32Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SInt32Rules instance
         */
        public static create(properties?: validate.ISInt32Rules): validate.SInt32Rules;

        /**
         * Encodes the specified SInt32Rules message. Does not implicitly {@link validate.SInt32Rules.verify|verify} messages.
         * @param message SInt32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.ISInt32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified SInt32Rules message, length delimited. Does not implicitly {@link validate.SInt32Rules.verify|verify} messages.
         * @param message SInt32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.ISInt32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SInt32Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SInt32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.SInt32Rules;

        /**
         * Decodes a SInt32Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SInt32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.SInt32Rules;

        /**
         * Verifies a SInt32Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a SInt32Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns SInt32Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.SInt32Rules;

        /**
         * Creates a plain object from a SInt32Rules message. Also converts values to other types if specified.
         * @param message SInt32Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.SInt32Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this SInt32Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for SInt32Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SInt64Rules. */
    interface ISInt64Rules {

        /** SInt64Rules const */
        "const"?: (number|Long|null);

        /** SInt64Rules lt */
        lt?: (number|Long|null);

        /** SInt64Rules lte */
        lte?: (number|Long|null);

        /** SInt64Rules gt */
        gt?: (number|Long|null);

        /** SInt64Rules gte */
        gte?: (number|Long|null);

        /** SInt64Rules in */
        "in"?: ((number|Long)[]|null);

        /** SInt64Rules not_in */
        not_in?: ((number|Long)[]|null);

        /** SInt64Rules ignore_empty */
        ignore_empty?: (boolean|null);
    }

    /** Represents a SInt64Rules. */
    class SInt64Rules implements ISInt64Rules {

        /**
         * Constructs a new SInt64Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.ISInt64Rules);

        /** SInt64Rules const. */
        public const: (number|Long);

        /** SInt64Rules lt. */
        public lt: (number|Long);

        /** SInt64Rules lte. */
        public lte: (number|Long);

        /** SInt64Rules gt. */
        public gt: (number|Long);

        /** SInt64Rules gte. */
        public gte: (number|Long);

        /** SInt64Rules in. */
        public in: (number|Long)[];

        /** SInt64Rules not_in. */
        public not_in: (number|Long)[];

        /** SInt64Rules ignore_empty. */
        public ignore_empty: boolean;

        /**
         * Creates a new SInt64Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SInt64Rules instance
         */
        public static create(properties?: validate.ISInt64Rules): validate.SInt64Rules;

        /**
         * Encodes the specified SInt64Rules message. Does not implicitly {@link validate.SInt64Rules.verify|verify} messages.
         * @param message SInt64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.ISInt64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified SInt64Rules message, length delimited. Does not implicitly {@link validate.SInt64Rules.verify|verify} messages.
         * @param message SInt64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.ISInt64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SInt64Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SInt64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.SInt64Rules;

        /**
         * Decodes a SInt64Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SInt64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.SInt64Rules;

        /**
         * Verifies a SInt64Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a SInt64Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns SInt64Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.SInt64Rules;

        /**
         * Creates a plain object from a SInt64Rules message. Also converts values to other types if specified.
         * @param message SInt64Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.SInt64Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this SInt64Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for SInt64Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a Fixed32Rules. */
    interface IFixed32Rules {

        /** Fixed32Rules const */
        "const"?: (number|null);

        /** Fixed32Rules lt */
        lt?: (number|null);

        /** Fixed32Rules lte */
        lte?: (number|null);

        /** Fixed32Rules gt */
        gt?: (number|null);

        /** Fixed32Rules gte */
        gte?: (number|null);

        /** Fixed32Rules in */
        "in"?: (number[]|null);

        /** Fixed32Rules not_in */
        not_in?: (number[]|null);

        /** Fixed32Rules ignore_empty */
        ignore_empty?: (boolean|null);
    }

    /** Represents a Fixed32Rules. */
    class Fixed32Rules implements IFixed32Rules {

        /**
         * Constructs a new Fixed32Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IFixed32Rules);

        /** Fixed32Rules const. */
        public const: number;

        /** Fixed32Rules lt. */
        public lt: number;

        /** Fixed32Rules lte. */
        public lte: number;

        /** Fixed32Rules gt. */
        public gt: number;

        /** Fixed32Rules gte. */
        public gte: number;

        /** Fixed32Rules in. */
        public in: number[];

        /** Fixed32Rules not_in. */
        public not_in: number[];

        /** Fixed32Rules ignore_empty. */
        public ignore_empty: boolean;

        /**
         * Creates a new Fixed32Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Fixed32Rules instance
         */
        public static create(properties?: validate.IFixed32Rules): validate.Fixed32Rules;

        /**
         * Encodes the specified Fixed32Rules message. Does not implicitly {@link validate.Fixed32Rules.verify|verify} messages.
         * @param message Fixed32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IFixed32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Fixed32Rules message, length delimited. Does not implicitly {@link validate.Fixed32Rules.verify|verify} messages.
         * @param message Fixed32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IFixed32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Fixed32Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Fixed32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.Fixed32Rules;

        /**
         * Decodes a Fixed32Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Fixed32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.Fixed32Rules;

        /**
         * Verifies a Fixed32Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Fixed32Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Fixed32Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.Fixed32Rules;

        /**
         * Creates a plain object from a Fixed32Rules message. Also converts values to other types if specified.
         * @param message Fixed32Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.Fixed32Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Fixed32Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for Fixed32Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a Fixed64Rules. */
    interface IFixed64Rules {

        /** Fixed64Rules const */
        "const"?: (number|Long|null);

        /** Fixed64Rules lt */
        lt?: (number|Long|null);

        /** Fixed64Rules lte */
        lte?: (number|Long|null);

        /** Fixed64Rules gt */
        gt?: (number|Long|null);

        /** Fixed64Rules gte */
        gte?: (number|Long|null);

        /** Fixed64Rules in */
        "in"?: ((number|Long)[]|null);

        /** Fixed64Rules not_in */
        not_in?: ((number|Long)[]|null);

        /** Fixed64Rules ignore_empty */
        ignore_empty?: (boolean|null);
    }

    /** Represents a Fixed64Rules. */
    class Fixed64Rules implements IFixed64Rules {

        /**
         * Constructs a new Fixed64Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IFixed64Rules);

        /** Fixed64Rules const. */
        public const: (number|Long);

        /** Fixed64Rules lt. */
        public lt: (number|Long);

        /** Fixed64Rules lte. */
        public lte: (number|Long);

        /** Fixed64Rules gt. */
        public gt: (number|Long);

        /** Fixed64Rules gte. */
        public gte: (number|Long);

        /** Fixed64Rules in. */
        public in: (number|Long)[];

        /** Fixed64Rules not_in. */
        public not_in: (number|Long)[];

        /** Fixed64Rules ignore_empty. */
        public ignore_empty: boolean;

        /**
         * Creates a new Fixed64Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Fixed64Rules instance
         */
        public static create(properties?: validate.IFixed64Rules): validate.Fixed64Rules;

        /**
         * Encodes the specified Fixed64Rules message. Does not implicitly {@link validate.Fixed64Rules.verify|verify} messages.
         * @param message Fixed64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IFixed64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Fixed64Rules message, length delimited. Does not implicitly {@link validate.Fixed64Rules.verify|verify} messages.
         * @param message Fixed64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IFixed64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Fixed64Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Fixed64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.Fixed64Rules;

        /**
         * Decodes a Fixed64Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Fixed64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.Fixed64Rules;

        /**
         * Verifies a Fixed64Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Fixed64Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Fixed64Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.Fixed64Rules;

        /**
         * Creates a plain object from a Fixed64Rules message. Also converts values to other types if specified.
         * @param message Fixed64Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.Fixed64Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Fixed64Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for Fixed64Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SFixed32Rules. */
    interface ISFixed32Rules {

        /** SFixed32Rules const */
        "const"?: (number|null);

        /** SFixed32Rules lt */
        lt?: (number|null);

        /** SFixed32Rules lte */
        lte?: (number|null);

        /** SFixed32Rules gt */
        gt?: (number|null);

        /** SFixed32Rules gte */
        gte?: (number|null);

        /** SFixed32Rules in */
        "in"?: (number[]|null);

        /** SFixed32Rules not_in */
        not_in?: (number[]|null);

        /** SFixed32Rules ignore_empty */
        ignore_empty?: (boolean|null);
    }

    /** Represents a SFixed32Rules. */
    class SFixed32Rules implements ISFixed32Rules {

        /**
         * Constructs a new SFixed32Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.ISFixed32Rules);

        /** SFixed32Rules const. */
        public const: number;

        /** SFixed32Rules lt. */
        public lt: number;

        /** SFixed32Rules lte. */
        public lte: number;

        /** SFixed32Rules gt. */
        public gt: number;

        /** SFixed32Rules gte. */
        public gte: number;

        /** SFixed32Rules in. */
        public in: number[];

        /** SFixed32Rules not_in. */
        public not_in: number[];

        /** SFixed32Rules ignore_empty. */
        public ignore_empty: boolean;

        /**
         * Creates a new SFixed32Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SFixed32Rules instance
         */
        public static create(properties?: validate.ISFixed32Rules): validate.SFixed32Rules;

        /**
         * Encodes the specified SFixed32Rules message. Does not implicitly {@link validate.SFixed32Rules.verify|verify} messages.
         * @param message SFixed32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.ISFixed32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified SFixed32Rules message, length delimited. Does not implicitly {@link validate.SFixed32Rules.verify|verify} messages.
         * @param message SFixed32Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.ISFixed32Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SFixed32Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SFixed32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.SFixed32Rules;

        /**
         * Decodes a SFixed32Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SFixed32Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.SFixed32Rules;

        /**
         * Verifies a SFixed32Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a SFixed32Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns SFixed32Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.SFixed32Rules;

        /**
         * Creates a plain object from a SFixed32Rules message. Also converts values to other types if specified.
         * @param message SFixed32Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.SFixed32Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this SFixed32Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for SFixed32Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SFixed64Rules. */
    interface ISFixed64Rules {

        /** SFixed64Rules const */
        "const"?: (number|Long|null);

        /** SFixed64Rules lt */
        lt?: (number|Long|null);

        /** SFixed64Rules lte */
        lte?: (number|Long|null);

        /** SFixed64Rules gt */
        gt?: (number|Long|null);

        /** SFixed64Rules gte */
        gte?: (number|Long|null);

        /** SFixed64Rules in */
        "in"?: ((number|Long)[]|null);

        /** SFixed64Rules not_in */
        not_in?: ((number|Long)[]|null);

        /** SFixed64Rules ignore_empty */
        ignore_empty?: (boolean|null);
    }

    /** Represents a SFixed64Rules. */
    class SFixed64Rules implements ISFixed64Rules {

        /**
         * Constructs a new SFixed64Rules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.ISFixed64Rules);

        /** SFixed64Rules const. */
        public const: (number|Long);

        /** SFixed64Rules lt. */
        public lt: (number|Long);

        /** SFixed64Rules lte. */
        public lte: (number|Long);

        /** SFixed64Rules gt. */
        public gt: (number|Long);

        /** SFixed64Rules gte. */
        public gte: (number|Long);

        /** SFixed64Rules in. */
        public in: (number|Long)[];

        /** SFixed64Rules not_in. */
        public not_in: (number|Long)[];

        /** SFixed64Rules ignore_empty. */
        public ignore_empty: boolean;

        /**
         * Creates a new SFixed64Rules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SFixed64Rules instance
         */
        public static create(properties?: validate.ISFixed64Rules): validate.SFixed64Rules;

        /**
         * Encodes the specified SFixed64Rules message. Does not implicitly {@link validate.SFixed64Rules.verify|verify} messages.
         * @param message SFixed64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.ISFixed64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified SFixed64Rules message, length delimited. Does not implicitly {@link validate.SFixed64Rules.verify|verify} messages.
         * @param message SFixed64Rules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.ISFixed64Rules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SFixed64Rules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SFixed64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.SFixed64Rules;

        /**
         * Decodes a SFixed64Rules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SFixed64Rules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.SFixed64Rules;

        /**
         * Verifies a SFixed64Rules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a SFixed64Rules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns SFixed64Rules
         */
        public static fromObject(object: { [k: string]: any }): validate.SFixed64Rules;

        /**
         * Creates a plain object from a SFixed64Rules message. Also converts values to other types if specified.
         * @param message SFixed64Rules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.SFixed64Rules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this SFixed64Rules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for SFixed64Rules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a BoolRules. */
    interface IBoolRules {

        /** BoolRules const */
        "const"?: (boolean|null);
    }

    /** Represents a BoolRules. */
    class BoolRules implements IBoolRules {

        /**
         * Constructs a new BoolRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IBoolRules);

        /** BoolRules const. */
        public const: boolean;

        /**
         * Creates a new BoolRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns BoolRules instance
         */
        public static create(properties?: validate.IBoolRules): validate.BoolRules;

        /**
         * Encodes the specified BoolRules message. Does not implicitly {@link validate.BoolRules.verify|verify} messages.
         * @param message BoolRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IBoolRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified BoolRules message, length delimited. Does not implicitly {@link validate.BoolRules.verify|verify} messages.
         * @param message BoolRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IBoolRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a BoolRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns BoolRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.BoolRules;

        /**
         * Decodes a BoolRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns BoolRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.BoolRules;

        /**
         * Verifies a BoolRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a BoolRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns BoolRules
         */
        public static fromObject(object: { [k: string]: any }): validate.BoolRules;

        /**
         * Creates a plain object from a BoolRules message. Also converts values to other types if specified.
         * @param message BoolRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.BoolRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this BoolRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for BoolRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a StringRules. */
    interface IStringRules {

        /** StringRules const */
        "const"?: (string|null);

        /** StringRules len */
        len?: (number|Long|null);

        /** StringRules min_len */
        min_len?: (number|Long|null);

        /** StringRules max_len */
        max_len?: (number|Long|null);

        /** StringRules len_bytes */
        len_bytes?: (number|Long|null);

        /** StringRules min_bytes */
        min_bytes?: (number|Long|null);

        /** StringRules max_bytes */
        max_bytes?: (number|Long|null);

        /** StringRules pattern */
        pattern?: (string|null);

        /** StringRules prefix */
        prefix?: (string|null);

        /** StringRules suffix */
        suffix?: (string|null);

        /** StringRules contains */
        contains?: (string|null);

        /** StringRules not_contains */
        not_contains?: (string|null);

        /** StringRules in */
        "in"?: (string[]|null);

        /** StringRules not_in */
        not_in?: (string[]|null);

        /** StringRules email */
        email?: (boolean|null);

        /** StringRules hostname */
        hostname?: (boolean|null);

        /** StringRules ip */
        ip?: (boolean|null);

        /** StringRules ipv4 */
        ipv4?: (boolean|null);

        /** StringRules ipv6 */
        ipv6?: (boolean|null);

        /** StringRules uri */
        uri?: (boolean|null);

        /** StringRules uri_ref */
        uri_ref?: (boolean|null);

        /** StringRules address */
        address?: (boolean|null);

        /** StringRules uuid */
        uuid?: (boolean|null);

        /** StringRules well_known_regex */
        well_known_regex?: (validate.KnownRegex|null);

        /** StringRules strict */
        strict?: (boolean|null);

        /** StringRules ignore_empty */
        ignore_empty?: (boolean|null);
    }

    /** Represents a StringRules. */
    class StringRules implements IStringRules {

        /**
         * Constructs a new StringRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IStringRules);

        /** StringRules const. */
        public const: string;

        /** StringRules len. */
        public len: (number|Long);

        /** StringRules min_len. */
        public min_len: (number|Long);

        /** StringRules max_len. */
        public max_len: (number|Long);

        /** StringRules len_bytes. */
        public len_bytes: (number|Long);

        /** StringRules min_bytes. */
        public min_bytes: (number|Long);

        /** StringRules max_bytes. */
        public max_bytes: (number|Long);

        /** StringRules pattern. */
        public pattern: string;

        /** StringRules prefix. */
        public prefix: string;

        /** StringRules suffix. */
        public suffix: string;

        /** StringRules contains. */
        public contains: string;

        /** StringRules not_contains. */
        public not_contains: string;

        /** StringRules in. */
        public in: string[];

        /** StringRules not_in. */
        public not_in: string[];

        /** StringRules email. */
        public email?: (boolean|null);

        /** StringRules hostname. */
        public hostname?: (boolean|null);

        /** StringRules ip. */
        public ip?: (boolean|null);

        /** StringRules ipv4. */
        public ipv4?: (boolean|null);

        /** StringRules ipv6. */
        public ipv6?: (boolean|null);

        /** StringRules uri. */
        public uri?: (boolean|null);

        /** StringRules uri_ref. */
        public uri_ref?: (boolean|null);

        /** StringRules address. */
        public address?: (boolean|null);

        /** StringRules uuid. */
        public uuid?: (boolean|null);

        /** StringRules well_known_regex. */
        public well_known_regex?: (validate.KnownRegex|null);

        /** StringRules strict. */
        public strict: boolean;

        /** StringRules ignore_empty. */
        public ignore_empty: boolean;

        /** StringRules well_known. */
        public well_known?: ("email"|"hostname"|"ip"|"ipv4"|"ipv6"|"uri"|"uri_ref"|"address"|"uuid"|"well_known_regex");

        /**
         * Creates a new StringRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns StringRules instance
         */
        public static create(properties?: validate.IStringRules): validate.StringRules;

        /**
         * Encodes the specified StringRules message. Does not implicitly {@link validate.StringRules.verify|verify} messages.
         * @param message StringRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IStringRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified StringRules message, length delimited. Does not implicitly {@link validate.StringRules.verify|verify} messages.
         * @param message StringRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IStringRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a StringRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns StringRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.StringRules;

        /**
         * Decodes a StringRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns StringRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.StringRules;

        /**
         * Verifies a StringRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a StringRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns StringRules
         */
        public static fromObject(object: { [k: string]: any }): validate.StringRules;

        /**
         * Creates a plain object from a StringRules message. Also converts values to other types if specified.
         * @param message StringRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.StringRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this StringRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for StringRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** KnownRegex enum. */
    enum KnownRegex {
        UNKNOWN = 0,
        HTTP_HEADER_NAME = 1,
        HTTP_HEADER_VALUE = 2
    }

    /** Properties of a BytesRules. */
    interface IBytesRules {

        /** BytesRules const */
        "const"?: (Uint8Array|null);

        /** BytesRules len */
        len?: (number|Long|null);

        /** BytesRules min_len */
        min_len?: (number|Long|null);

        /** BytesRules max_len */
        max_len?: (number|Long|null);

        /** BytesRules pattern */
        pattern?: (string|null);

        /** BytesRules prefix */
        prefix?: (Uint8Array|null);

        /** BytesRules suffix */
        suffix?: (Uint8Array|null);

        /** BytesRules contains */
        contains?: (Uint8Array|null);

        /** BytesRules in */
        "in"?: (Uint8Array[]|null);

        /** BytesRules not_in */
        not_in?: (Uint8Array[]|null);

        /** BytesRules ip */
        ip?: (boolean|null);

        /** BytesRules ipv4 */
        ipv4?: (boolean|null);

        /** BytesRules ipv6 */
        ipv6?: (boolean|null);

        /** BytesRules ignore_empty */
        ignore_empty?: (boolean|null);
    }

    /** Represents a BytesRules. */
    class BytesRules implements IBytesRules {

        /**
         * Constructs a new BytesRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IBytesRules);

        /** BytesRules const. */
        public const: Uint8Array;

        /** BytesRules len. */
        public len: (number|Long);

        /** BytesRules min_len. */
        public min_len: (number|Long);

        /** BytesRules max_len. */
        public max_len: (number|Long);

        /** BytesRules pattern. */
        public pattern: string;

        /** BytesRules prefix. */
        public prefix: Uint8Array;

        /** BytesRules suffix. */
        public suffix: Uint8Array;

        /** BytesRules contains. */
        public contains: Uint8Array;

        /** BytesRules in. */
        public in: Uint8Array[];

        /** BytesRules not_in. */
        public not_in: Uint8Array[];

        /** BytesRules ip. */
        public ip?: (boolean|null);

        /** BytesRules ipv4. */
        public ipv4?: (boolean|null);

        /** BytesRules ipv6. */
        public ipv6?: (boolean|null);

        /** BytesRules ignore_empty. */
        public ignore_empty: boolean;

        /** BytesRules well_known. */
        public well_known?: ("ip"|"ipv4"|"ipv6");

        /**
         * Creates a new BytesRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns BytesRules instance
         */
        public static create(properties?: validate.IBytesRules): validate.BytesRules;

        /**
         * Encodes the specified BytesRules message. Does not implicitly {@link validate.BytesRules.verify|verify} messages.
         * @param message BytesRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IBytesRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified BytesRules message, length delimited. Does not implicitly {@link validate.BytesRules.verify|verify} messages.
         * @param message BytesRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IBytesRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a BytesRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns BytesRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.BytesRules;

        /**
         * Decodes a BytesRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns BytesRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.BytesRules;

        /**
         * Verifies a BytesRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a BytesRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns BytesRules
         */
        public static fromObject(object: { [k: string]: any }): validate.BytesRules;

        /**
         * Creates a plain object from a BytesRules message. Also converts values to other types if specified.
         * @param message BytesRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.BytesRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this BytesRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for BytesRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an EnumRules. */
    interface IEnumRules {

        /** EnumRules const */
        "const"?: (number|null);

        /** EnumRules defined_only */
        defined_only?: (boolean|null);

        /** EnumRules in */
        "in"?: (number[]|null);

        /** EnumRules not_in */
        not_in?: (number[]|null);
    }

    /** Represents an EnumRules. */
    class EnumRules implements IEnumRules {

        /**
         * Constructs a new EnumRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IEnumRules);

        /** EnumRules const. */
        public const: number;

        /** EnumRules defined_only. */
        public defined_only: boolean;

        /** EnumRules in. */
        public in: number[];

        /** EnumRules not_in. */
        public not_in: number[];

        /**
         * Creates a new EnumRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns EnumRules instance
         */
        public static create(properties?: validate.IEnumRules): validate.EnumRules;

        /**
         * Encodes the specified EnumRules message. Does not implicitly {@link validate.EnumRules.verify|verify} messages.
         * @param message EnumRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IEnumRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified EnumRules message, length delimited. Does not implicitly {@link validate.EnumRules.verify|verify} messages.
         * @param message EnumRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IEnumRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an EnumRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns EnumRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.EnumRules;

        /**
         * Decodes an EnumRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns EnumRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.EnumRules;

        /**
         * Verifies an EnumRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an EnumRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns EnumRules
         */
        public static fromObject(object: { [k: string]: any }): validate.EnumRules;

        /**
         * Creates a plain object from an EnumRules message. Also converts values to other types if specified.
         * @param message EnumRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.EnumRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this EnumRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for EnumRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MessageRules. */
    interface IMessageRules {

        /** MessageRules skip */
        skip?: (boolean|null);

        /** MessageRules required */
        required?: (boolean|null);
    }

    /** Represents a MessageRules. */
    class MessageRules implements IMessageRules {

        /**
         * Constructs a new MessageRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IMessageRules);

        /** MessageRules skip. */
        public skip: boolean;

        /** MessageRules required. */
        public required: boolean;

        /**
         * Creates a new MessageRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MessageRules instance
         */
        public static create(properties?: validate.IMessageRules): validate.MessageRules;

        /**
         * Encodes the specified MessageRules message. Does not implicitly {@link validate.MessageRules.verify|verify} messages.
         * @param message MessageRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IMessageRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MessageRules message, length delimited. Does not implicitly {@link validate.MessageRules.verify|verify} messages.
         * @param message MessageRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IMessageRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MessageRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MessageRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.MessageRules;

        /**
         * Decodes a MessageRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MessageRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.MessageRules;

        /**
         * Verifies a MessageRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MessageRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MessageRules
         */
        public static fromObject(object: { [k: string]: any }): validate.MessageRules;

        /**
         * Creates a plain object from a MessageRules message. Also converts values to other types if specified.
         * @param message MessageRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.MessageRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MessageRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MessageRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a RepeatedRules. */
    interface IRepeatedRules {

        /** RepeatedRules min_items */
        min_items?: (number|Long|null);

        /** RepeatedRules max_items */
        max_items?: (number|Long|null);

        /** RepeatedRules unique */
        unique?: (boolean|null);

        /** RepeatedRules items */
        items?: (validate.IFieldRules|null);

        /** RepeatedRules ignore_empty */
        ignore_empty?: (boolean|null);
    }

    /** Represents a RepeatedRules. */
    class RepeatedRules implements IRepeatedRules {

        /**
         * Constructs a new RepeatedRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IRepeatedRules);

        /** RepeatedRules min_items. */
        public min_items: (number|Long);

        /** RepeatedRules max_items. */
        public max_items: (number|Long);

        /** RepeatedRules unique. */
        public unique: boolean;

        /** RepeatedRules items. */
        public items?: (validate.IFieldRules|null);

        /** RepeatedRules ignore_empty. */
        public ignore_empty: boolean;

        /**
         * Creates a new RepeatedRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns RepeatedRules instance
         */
        public static create(properties?: validate.IRepeatedRules): validate.RepeatedRules;

        /**
         * Encodes the specified RepeatedRules message. Does not implicitly {@link validate.RepeatedRules.verify|verify} messages.
         * @param message RepeatedRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IRepeatedRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified RepeatedRules message, length delimited. Does not implicitly {@link validate.RepeatedRules.verify|verify} messages.
         * @param message RepeatedRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IRepeatedRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RepeatedRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns RepeatedRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.RepeatedRules;

        /**
         * Decodes a RepeatedRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns RepeatedRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.RepeatedRules;

        /**
         * Verifies a RepeatedRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a RepeatedRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns RepeatedRules
         */
        public static fromObject(object: { [k: string]: any }): validate.RepeatedRules;

        /**
         * Creates a plain object from a RepeatedRules message. Also converts values to other types if specified.
         * @param message RepeatedRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.RepeatedRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this RepeatedRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for RepeatedRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MapRules. */
    interface IMapRules {

        /** MapRules min_pairs */
        min_pairs?: (number|Long|null);

        /** MapRules max_pairs */
        max_pairs?: (number|Long|null);

        /** MapRules no_sparse */
        no_sparse?: (boolean|null);

        /** MapRules keys */
        keys?: (validate.IFieldRules|null);

        /** MapRules values */
        values?: (validate.IFieldRules|null);

        /** MapRules ignore_empty */
        ignore_empty?: (boolean|null);
    }

    /** Represents a MapRules. */
    class MapRules implements IMapRules {

        /**
         * Constructs a new MapRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IMapRules);

        /** MapRules min_pairs. */
        public min_pairs: (number|Long);

        /** MapRules max_pairs. */
        public max_pairs: (number|Long);

        /** MapRules no_sparse. */
        public no_sparse: boolean;

        /** MapRules keys. */
        public keys?: (validate.IFieldRules|null);

        /** MapRules values. */
        public values?: (validate.IFieldRules|null);

        /** MapRules ignore_empty. */
        public ignore_empty: boolean;

        /**
         * Creates a new MapRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MapRules instance
         */
        public static create(properties?: validate.IMapRules): validate.MapRules;

        /**
         * Encodes the specified MapRules message. Does not implicitly {@link validate.MapRules.verify|verify} messages.
         * @param message MapRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IMapRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MapRules message, length delimited. Does not implicitly {@link validate.MapRules.verify|verify} messages.
         * @param message MapRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IMapRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MapRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MapRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.MapRules;

        /**
         * Decodes a MapRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MapRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.MapRules;

        /**
         * Verifies a MapRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MapRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MapRules
         */
        public static fromObject(object: { [k: string]: any }): validate.MapRules;

        /**
         * Creates a plain object from a MapRules message. Also converts values to other types if specified.
         * @param message MapRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.MapRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MapRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MapRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an AnyRules. */
    interface IAnyRules {

        /** AnyRules required */
        required?: (boolean|null);

        /** AnyRules in */
        "in"?: (string[]|null);

        /** AnyRules not_in */
        not_in?: (string[]|null);
    }

    /** Represents an AnyRules. */
    class AnyRules implements IAnyRules {

        /**
         * Constructs a new AnyRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IAnyRules);

        /** AnyRules required. */
        public required: boolean;

        /** AnyRules in. */
        public in: string[];

        /** AnyRules not_in. */
        public not_in: string[];

        /**
         * Creates a new AnyRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns AnyRules instance
         */
        public static create(properties?: validate.IAnyRules): validate.AnyRules;

        /**
         * Encodes the specified AnyRules message. Does not implicitly {@link validate.AnyRules.verify|verify} messages.
         * @param message AnyRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IAnyRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified AnyRules message, length delimited. Does not implicitly {@link validate.AnyRules.verify|verify} messages.
         * @param message AnyRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IAnyRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an AnyRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns AnyRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.AnyRules;

        /**
         * Decodes an AnyRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns AnyRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.AnyRules;

        /**
         * Verifies an AnyRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an AnyRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns AnyRules
         */
        public static fromObject(object: { [k: string]: any }): validate.AnyRules;

        /**
         * Creates a plain object from an AnyRules message. Also converts values to other types if specified.
         * @param message AnyRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.AnyRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this AnyRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for AnyRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a DurationRules. */
    interface IDurationRules {

        /** DurationRules required */
        required?: (boolean|null);

        /** DurationRules const */
        "const"?: (google.protobuf.IDuration|null);

        /** DurationRules lt */
        lt?: (google.protobuf.IDuration|null);

        /** DurationRules lte */
        lte?: (google.protobuf.IDuration|null);

        /** DurationRules gt */
        gt?: (google.protobuf.IDuration|null);

        /** DurationRules gte */
        gte?: (google.protobuf.IDuration|null);

        /** DurationRules in */
        "in"?: (google.protobuf.IDuration[]|null);

        /** DurationRules not_in */
        not_in?: (google.protobuf.IDuration[]|null);
    }

    /** Represents a DurationRules. */
    class DurationRules implements IDurationRules {

        /**
         * Constructs a new DurationRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.IDurationRules);

        /** DurationRules required. */
        public required: boolean;

        /** DurationRules const. */
        public const?: (google.protobuf.IDuration|null);

        /** DurationRules lt. */
        public lt?: (google.protobuf.IDuration|null);

        /** DurationRules lte. */
        public lte?: (google.protobuf.IDuration|null);

        /** DurationRules gt. */
        public gt?: (google.protobuf.IDuration|null);

        /** DurationRules gte. */
        public gte?: (google.protobuf.IDuration|null);

        /** DurationRules in. */
        public in: google.protobuf.IDuration[];

        /** DurationRules not_in. */
        public not_in: google.protobuf.IDuration[];

        /**
         * Creates a new DurationRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DurationRules instance
         */
        public static create(properties?: validate.IDurationRules): validate.DurationRules;

        /**
         * Encodes the specified DurationRules message. Does not implicitly {@link validate.DurationRules.verify|verify} messages.
         * @param message DurationRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.IDurationRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified DurationRules message, length delimited. Does not implicitly {@link validate.DurationRules.verify|verify} messages.
         * @param message DurationRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.IDurationRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a DurationRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DurationRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.DurationRules;

        /**
         * Decodes a DurationRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DurationRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.DurationRules;

        /**
         * Verifies a DurationRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a DurationRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns DurationRules
         */
        public static fromObject(object: { [k: string]: any }): validate.DurationRules;

        /**
         * Creates a plain object from a DurationRules message. Also converts values to other types if specified.
         * @param message DurationRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.DurationRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this DurationRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for DurationRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TimestampRules. */
    interface ITimestampRules {

        /** TimestampRules required */
        required?: (boolean|null);

        /** TimestampRules const */
        "const"?: (google.protobuf.ITimestamp|null);

        /** TimestampRules lt */
        lt?: (google.protobuf.ITimestamp|null);

        /** TimestampRules lte */
        lte?: (google.protobuf.ITimestamp|null);

        /** TimestampRules gt */
        gt?: (google.protobuf.ITimestamp|null);

        /** TimestampRules gte */
        gte?: (google.protobuf.ITimestamp|null);

        /** TimestampRules lt_now */
        lt_now?: (boolean|null);

        /** TimestampRules gt_now */
        gt_now?: (boolean|null);

        /** TimestampRules within */
        within?: (google.protobuf.IDuration|null);
    }

    /** Represents a TimestampRules. */
    class TimestampRules implements ITimestampRules {

        /**
         * Constructs a new TimestampRules.
         * @param [properties] Properties to set
         */
        constructor(properties?: validate.ITimestampRules);

        /** TimestampRules required. */
        public required: boolean;

        /** TimestampRules const. */
        public const?: (google.protobuf.ITimestamp|null);

        /** TimestampRules lt. */
        public lt?: (google.protobuf.ITimestamp|null);

        /** TimestampRules lte. */
        public lte?: (google.protobuf.ITimestamp|null);

        /** TimestampRules gt. */
        public gt?: (google.protobuf.ITimestamp|null);

        /** TimestampRules gte. */
        public gte?: (google.protobuf.ITimestamp|null);

        /** TimestampRules lt_now. */
        public lt_now: boolean;

        /** TimestampRules gt_now. */
        public gt_now: boolean;

        /** TimestampRules within. */
        public within?: (google.protobuf.IDuration|null);

        /**
         * Creates a new TimestampRules instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TimestampRules instance
         */
        public static create(properties?: validate.ITimestampRules): validate.TimestampRules;

        /**
         * Encodes the specified TimestampRules message. Does not implicitly {@link validate.TimestampRules.verify|verify} messages.
         * @param message TimestampRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: validate.ITimestampRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TimestampRules message, length delimited. Does not implicitly {@link validate.TimestampRules.verify|verify} messages.
         * @param message TimestampRules message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: validate.ITimestampRules, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TimestampRules message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns TimestampRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): validate.TimestampRules;

        /**
         * Decodes a TimestampRules message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns TimestampRules
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): validate.TimestampRules;

        /**
         * Verifies a TimestampRules message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TimestampRules message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TimestampRules
         */
        public static fromObject(object: { [k: string]: any }): validate.TimestampRules;

        /**
         * Creates a plain object from a TimestampRules message. Also converts values to other types if specified.
         * @param message TimestampRules
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: validate.TimestampRules, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TimestampRules to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for TimestampRules
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }
}

/** Namespace google. */
export namespace google {

    /** Namespace api. */
    namespace api {

        /** Properties of a Http. */
        interface IHttp {

            /** Http rules */
            rules?: (google.api.IHttpRule[]|null);
        }

        /** Represents a Http. */
        class Http implements IHttp {

            /**
             * Constructs a new Http.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.api.IHttp);

            /** Http rules. */
            public rules: google.api.IHttpRule[];

            /**
             * Creates a new Http instance using the specified properties.
             * @param [properties] Properties to set
             * @returns Http instance
             */
            public static create(properties?: google.api.IHttp): google.api.Http;

            /**
             * Encodes the specified Http message. Does not implicitly {@link google.api.Http.verify|verify} messages.
             * @param message Http message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.api.IHttp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified Http message, length delimited. Does not implicitly {@link google.api.Http.verify|verify} messages.
             * @param message Http message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.api.IHttp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a Http message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns Http
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.api.Http;

            /**
             * Decodes a Http message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns Http
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.api.Http;

            /**
             * Verifies a Http message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a Http message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns Http
             */
            public static fromObject(object: { [k: string]: any }): google.api.Http;

            /**
             * Creates a plain object from a Http message. Also converts values to other types if specified.
             * @param message Http
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.api.Http, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this Http to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for Http
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a HttpRule. */
        interface IHttpRule {

            /** HttpRule get */
            get?: (string|null);

            /** HttpRule put */
            put?: (string|null);

            /** HttpRule post */
            post?: (string|null);

            /** HttpRule delete */
            "delete"?: (string|null);

            /** HttpRule patch */
            patch?: (string|null);

            /** HttpRule custom */
            custom?: (google.api.ICustomHttpPattern|null);

            /** HttpRule selector */
            selector?: (string|null);

            /** HttpRule body */
            body?: (string|null);

            /** HttpRule additional_bindings */
            additional_bindings?: (google.api.IHttpRule[]|null);
        }

        /** Represents a HttpRule. */
        class HttpRule implements IHttpRule {

            /**
             * Constructs a new HttpRule.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.api.IHttpRule);

            /** HttpRule get. */
            public get?: (string|null);

            /** HttpRule put. */
            public put?: (string|null);

            /** HttpRule post. */
            public post?: (string|null);

            /** HttpRule delete. */
            public delete?: (string|null);

            /** HttpRule patch. */
            public patch?: (string|null);

            /** HttpRule custom. */
            public custom?: (google.api.ICustomHttpPattern|null);

            /** HttpRule selector. */
            public selector: string;

            /** HttpRule body. */
            public body: string;

            /** HttpRule additional_bindings. */
            public additional_bindings: google.api.IHttpRule[];

            /** HttpRule pattern. */
            public pattern?: ("get"|"put"|"post"|"delete"|"patch"|"custom");

            /**
             * Creates a new HttpRule instance using the specified properties.
             * @param [properties] Properties to set
             * @returns HttpRule instance
             */
            public static create(properties?: google.api.IHttpRule): google.api.HttpRule;

            /**
             * Encodes the specified HttpRule message. Does not implicitly {@link google.api.HttpRule.verify|verify} messages.
             * @param message HttpRule message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.api.IHttpRule, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified HttpRule message, length delimited. Does not implicitly {@link google.api.HttpRule.verify|verify} messages.
             * @param message HttpRule message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.api.IHttpRule, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a HttpRule message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns HttpRule
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.api.HttpRule;

            /**
             * Decodes a HttpRule message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns HttpRule
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.api.HttpRule;

            /**
             * Verifies a HttpRule message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a HttpRule message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns HttpRule
             */
            public static fromObject(object: { [k: string]: any }): google.api.HttpRule;

            /**
             * Creates a plain object from a HttpRule message. Also converts values to other types if specified.
             * @param message HttpRule
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.api.HttpRule, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this HttpRule to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for HttpRule
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a CustomHttpPattern. */
        interface ICustomHttpPattern {

            /** CustomHttpPattern kind */
            kind?: (string|null);

            /** CustomHttpPattern path */
            path?: (string|null);
        }

        /** Represents a CustomHttpPattern. */
        class CustomHttpPattern implements ICustomHttpPattern {

            /**
             * Constructs a new CustomHttpPattern.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.api.ICustomHttpPattern);

            /** CustomHttpPattern kind. */
            public kind: string;

            /** CustomHttpPattern path. */
            public path: string;

            /**
             * Creates a new CustomHttpPattern instance using the specified properties.
             * @param [properties] Properties to set
             * @returns CustomHttpPattern instance
             */
            public static create(properties?: google.api.ICustomHttpPattern): google.api.CustomHttpPattern;

            /**
             * Encodes the specified CustomHttpPattern message. Does not implicitly {@link google.api.CustomHttpPattern.verify|verify} messages.
             * @param message CustomHttpPattern message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.api.ICustomHttpPattern, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified CustomHttpPattern message, length delimited. Does not implicitly {@link google.api.CustomHttpPattern.verify|verify} messages.
             * @param message CustomHttpPattern message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.api.ICustomHttpPattern, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a CustomHttpPattern message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns CustomHttpPattern
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.api.CustomHttpPattern;

            /**
             * Decodes a CustomHttpPattern message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns CustomHttpPattern
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.api.CustomHttpPattern;

            /**
             * Verifies a CustomHttpPattern message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a CustomHttpPattern message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns CustomHttpPattern
             */
            public static fromObject(object: { [k: string]: any }): google.api.CustomHttpPattern;

            /**
             * Creates a plain object from a CustomHttpPattern message. Also converts values to other types if specified.
             * @param message CustomHttpPattern
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.api.CustomHttpPattern, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this CustomHttpPattern to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for CustomHttpPattern
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }
    }

    /** Namespace protobuf. */
    namespace protobuf {

        /** Properties of a FileDescriptorSet. */
        interface IFileDescriptorSet {

            /** FileDescriptorSet file */
            file?: (google.protobuf.IFileDescriptorProto[]|null);
        }

        /** Represents a FileDescriptorSet. */
        class FileDescriptorSet implements IFileDescriptorSet {

            /**
             * Constructs a new FileDescriptorSet.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IFileDescriptorSet);

            /** FileDescriptorSet file. */
            public file: google.protobuf.IFileDescriptorProto[];

            /**
             * Creates a new FileDescriptorSet instance using the specified properties.
             * @param [properties] Properties to set
             * @returns FileDescriptorSet instance
             */
            public static create(properties?: google.protobuf.IFileDescriptorSet): google.protobuf.FileDescriptorSet;

            /**
             * Encodes the specified FileDescriptorSet message. Does not implicitly {@link google.protobuf.FileDescriptorSet.verify|verify} messages.
             * @param message FileDescriptorSet message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IFileDescriptorSet, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified FileDescriptorSet message, length delimited. Does not implicitly {@link google.protobuf.FileDescriptorSet.verify|verify} messages.
             * @param message FileDescriptorSet message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IFileDescriptorSet, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a FileDescriptorSet message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns FileDescriptorSet
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FileDescriptorSet;

            /**
             * Decodes a FileDescriptorSet message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns FileDescriptorSet
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FileDescriptorSet;

            /**
             * Verifies a FileDescriptorSet message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a FileDescriptorSet message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns FileDescriptorSet
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.FileDescriptorSet;

            /**
             * Creates a plain object from a FileDescriptorSet message. Also converts values to other types if specified.
             * @param message FileDescriptorSet
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.FileDescriptorSet, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this FileDescriptorSet to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for FileDescriptorSet
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Edition enum. */
        enum Edition {
            EDITION_UNKNOWN = 0,
            EDITION_LEGACY = 900,
            EDITION_PROTO2 = 998,
            EDITION_PROTO3 = 999,
            EDITION_2023 = 1000,
            EDITION_2024 = 1001,
            EDITION_1_TEST_ONLY = 1,
            EDITION_2_TEST_ONLY = 2,
            EDITION_99997_TEST_ONLY = 99997,
            EDITION_99998_TEST_ONLY = 99998,
            EDITION_99999_TEST_ONLY = 99999,
            EDITION_MAX = 2147483647
        }

        /** Properties of a FileDescriptorProto. */
        interface IFileDescriptorProto {

            /** FileDescriptorProto name */
            name?: (string|null);

            /** FileDescriptorProto package */
            "package"?: (string|null);

            /** FileDescriptorProto dependency */
            dependency?: (string[]|null);

            /** FileDescriptorProto public_dependency */
            public_dependency?: (number[]|null);

            /** FileDescriptorProto weak_dependency */
            weak_dependency?: (number[]|null);

            /** FileDescriptorProto option_dependency */
            option_dependency?: (string[]|null);

            /** FileDescriptorProto message_type */
            message_type?: (google.protobuf.IDescriptorProto[]|null);

            /** FileDescriptorProto enum_type */
            enum_type?: (google.protobuf.IEnumDescriptorProto[]|null);

            /** FileDescriptorProto service */
            service?: (google.protobuf.IServiceDescriptorProto[]|null);

            /** FileDescriptorProto extension */
            extension?: (google.protobuf.IFieldDescriptorProto[]|null);

            /** FileDescriptorProto options */
            options?: (google.protobuf.IFileOptions|null);

            /** FileDescriptorProto source_code_info */
            source_code_info?: (google.protobuf.ISourceCodeInfo|null);

            /** FileDescriptorProto syntax */
            syntax?: (string|null);

            /** FileDescriptorProto edition */
            edition?: (google.protobuf.Edition|null);
        }

        /** Represents a FileDescriptorProto. */
        class FileDescriptorProto implements IFileDescriptorProto {

            /**
             * Constructs a new FileDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IFileDescriptorProto);

            /** FileDescriptorProto name. */
            public name: string;

            /** FileDescriptorProto package. */
            public package: string;

            /** FileDescriptorProto dependency. */
            public dependency: string[];

            /** FileDescriptorProto public_dependency. */
            public public_dependency: number[];

            /** FileDescriptorProto weak_dependency. */
            public weak_dependency: number[];

            /** FileDescriptorProto option_dependency. */
            public option_dependency: string[];

            /** FileDescriptorProto message_type. */
            public message_type: google.protobuf.IDescriptorProto[];

            /** FileDescriptorProto enum_type. */
            public enum_type: google.protobuf.IEnumDescriptorProto[];

            /** FileDescriptorProto service. */
            public service: google.protobuf.IServiceDescriptorProto[];

            /** FileDescriptorProto extension. */
            public extension: google.protobuf.IFieldDescriptorProto[];

            /** FileDescriptorProto options. */
            public options?: (google.protobuf.IFileOptions|null);

            /** FileDescriptorProto source_code_info. */
            public source_code_info?: (google.protobuf.ISourceCodeInfo|null);

            /** FileDescriptorProto syntax. */
            public syntax: string;

            /** FileDescriptorProto edition. */
            public edition: google.protobuf.Edition;

            /**
             * Creates a new FileDescriptorProto instance using the specified properties.
             * @param [properties] Properties to set
             * @returns FileDescriptorProto instance
             */
            public static create(properties?: google.protobuf.IFileDescriptorProto): google.protobuf.FileDescriptorProto;

            /**
             * Encodes the specified FileDescriptorProto message. Does not implicitly {@link google.protobuf.FileDescriptorProto.verify|verify} messages.
             * @param message FileDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IFileDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified FileDescriptorProto message, length delimited. Does not implicitly {@link google.protobuf.FileDescriptorProto.verify|verify} messages.
             * @param message FileDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IFileDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a FileDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns FileDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FileDescriptorProto;

            /**
             * Decodes a FileDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns FileDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FileDescriptorProto;

            /**
             * Verifies a FileDescriptorProto message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a FileDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns FileDescriptorProto
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.FileDescriptorProto;

            /**
             * Creates a plain object from a FileDescriptorProto message. Also converts values to other types if specified.
             * @param message FileDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.FileDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this FileDescriptorProto to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for FileDescriptorProto
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a DescriptorProto. */
        interface IDescriptorProto {

            /** DescriptorProto name */
            name?: (string|null);

            /** DescriptorProto field */
            field?: (google.protobuf.IFieldDescriptorProto[]|null);

            /** DescriptorProto extension */
            extension?: (google.protobuf.IFieldDescriptorProto[]|null);

            /** DescriptorProto nested_type */
            nested_type?: (google.protobuf.IDescriptorProto[]|null);

            /** DescriptorProto enum_type */
            enum_type?: (google.protobuf.IEnumDescriptorProto[]|null);

            /** DescriptorProto extension_range */
            extension_range?: (google.protobuf.DescriptorProto.IExtensionRange[]|null);

            /** DescriptorProto oneof_decl */
            oneof_decl?: (google.protobuf.IOneofDescriptorProto[]|null);

            /** DescriptorProto options */
            options?: (google.protobuf.IMessageOptions|null);

            /** DescriptorProto reserved_range */
            reserved_range?: (google.protobuf.DescriptorProto.IReservedRange[]|null);

            /** DescriptorProto reserved_name */
            reserved_name?: (string[]|null);

            /** DescriptorProto visibility */
            visibility?: (google.protobuf.SymbolVisibility|null);
        }

        /** Represents a DescriptorProto. */
        class DescriptorProto implements IDescriptorProto {

            /**
             * Constructs a new DescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IDescriptorProto);

            /** DescriptorProto name. */
            public name: string;

            /** DescriptorProto field. */
            public field: google.protobuf.IFieldDescriptorProto[];

            /** DescriptorProto extension. */
            public extension: google.protobuf.IFieldDescriptorProto[];

            /** DescriptorProto nested_type. */
            public nested_type: google.protobuf.IDescriptorProto[];

            /** DescriptorProto enum_type. */
            public enum_type: google.protobuf.IEnumDescriptorProto[];

            /** DescriptorProto extension_range. */
            public extension_range: google.protobuf.DescriptorProto.IExtensionRange[];

            /** DescriptorProto oneof_decl. */
            public oneof_decl: google.protobuf.IOneofDescriptorProto[];

            /** DescriptorProto options. */
            public options?: (google.protobuf.IMessageOptions|null);

            /** DescriptorProto reserved_range. */
            public reserved_range: google.protobuf.DescriptorProto.IReservedRange[];

            /** DescriptorProto reserved_name. */
            public reserved_name: string[];

            /** DescriptorProto visibility. */
            public visibility: google.protobuf.SymbolVisibility;

            /**
             * Creates a new DescriptorProto instance using the specified properties.
             * @param [properties] Properties to set
             * @returns DescriptorProto instance
             */
            public static create(properties?: google.protobuf.IDescriptorProto): google.protobuf.DescriptorProto;

            /**
             * Encodes the specified DescriptorProto message. Does not implicitly {@link google.protobuf.DescriptorProto.verify|verify} messages.
             * @param message DescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified DescriptorProto message, length delimited. Does not implicitly {@link google.protobuf.DescriptorProto.verify|verify} messages.
             * @param message DescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a DescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns DescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.DescriptorProto;

            /**
             * Decodes a DescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns DescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.DescriptorProto;

            /**
             * Verifies a DescriptorProto message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a DescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns DescriptorProto
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.DescriptorProto;

            /**
             * Creates a plain object from a DescriptorProto message. Also converts values to other types if specified.
             * @param message DescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.DescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this DescriptorProto to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for DescriptorProto
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace DescriptorProto {

            /** Properties of an ExtensionRange. */
            interface IExtensionRange {

                /** ExtensionRange start */
                start?: (number|null);

                /** ExtensionRange end */
                end?: (number|null);

                /** ExtensionRange options */
                options?: (google.protobuf.IExtensionRangeOptions|null);
            }

            /** Represents an ExtensionRange. */
            class ExtensionRange implements IExtensionRange {

                /**
                 * Constructs a new ExtensionRange.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: google.protobuf.DescriptorProto.IExtensionRange);

                /** ExtensionRange start. */
                public start: number;

                /** ExtensionRange end. */
                public end: number;

                /** ExtensionRange options. */
                public options?: (google.protobuf.IExtensionRangeOptions|null);

                /**
                 * Creates a new ExtensionRange instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ExtensionRange instance
                 */
                public static create(properties?: google.protobuf.DescriptorProto.IExtensionRange): google.protobuf.DescriptorProto.ExtensionRange;

                /**
                 * Encodes the specified ExtensionRange message. Does not implicitly {@link google.protobuf.DescriptorProto.ExtensionRange.verify|verify} messages.
                 * @param message ExtensionRange message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: google.protobuf.DescriptorProto.IExtensionRange, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ExtensionRange message, length delimited. Does not implicitly {@link google.protobuf.DescriptorProto.ExtensionRange.verify|verify} messages.
                 * @param message ExtensionRange message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: google.protobuf.DescriptorProto.IExtensionRange, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an ExtensionRange message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ExtensionRange
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.DescriptorProto.ExtensionRange;

                /**
                 * Decodes an ExtensionRange message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ExtensionRange
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.DescriptorProto.ExtensionRange;

                /**
                 * Verifies an ExtensionRange message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an ExtensionRange message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ExtensionRange
                 */
                public static fromObject(object: { [k: string]: any }): google.protobuf.DescriptorProto.ExtensionRange;

                /**
                 * Creates a plain object from an ExtensionRange message. Also converts values to other types if specified.
                 * @param message ExtensionRange
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: google.protobuf.DescriptorProto.ExtensionRange, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ExtensionRange to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ExtensionRange
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a ReservedRange. */
            interface IReservedRange {

                /** ReservedRange start */
                start?: (number|null);

                /** ReservedRange end */
                end?: (number|null);
            }

            /** Represents a ReservedRange. */
            class ReservedRange implements IReservedRange {

                /**
                 * Constructs a new ReservedRange.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: google.protobuf.DescriptorProto.IReservedRange);

                /** ReservedRange start. */
                public start: number;

                /** ReservedRange end. */
                public end: number;

                /**
                 * Creates a new ReservedRange instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns ReservedRange instance
                 */
                public static create(properties?: google.protobuf.DescriptorProto.IReservedRange): google.protobuf.DescriptorProto.ReservedRange;

                /**
                 * Encodes the specified ReservedRange message. Does not implicitly {@link google.protobuf.DescriptorProto.ReservedRange.verify|verify} messages.
                 * @param message ReservedRange message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: google.protobuf.DescriptorProto.IReservedRange, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified ReservedRange message, length delimited. Does not implicitly {@link google.protobuf.DescriptorProto.ReservedRange.verify|verify} messages.
                 * @param message ReservedRange message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: google.protobuf.DescriptorProto.IReservedRange, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a ReservedRange message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns ReservedRange
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.DescriptorProto.ReservedRange;

                /**
                 * Decodes a ReservedRange message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns ReservedRange
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.DescriptorProto.ReservedRange;

                /**
                 * Verifies a ReservedRange message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a ReservedRange message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns ReservedRange
                 */
                public static fromObject(object: { [k: string]: any }): google.protobuf.DescriptorProto.ReservedRange;

                /**
                 * Creates a plain object from a ReservedRange message. Also converts values to other types if specified.
                 * @param message ReservedRange
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: google.protobuf.DescriptorProto.ReservedRange, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this ReservedRange to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for ReservedRange
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of an ExtensionRangeOptions. */
        interface IExtensionRangeOptions {

            /** ExtensionRangeOptions uninterpreted_option */
            uninterpreted_option?: (google.protobuf.IUninterpretedOption[]|null);

            /** ExtensionRangeOptions declaration */
            declaration?: (google.protobuf.ExtensionRangeOptions.IDeclaration[]|null);

            /** ExtensionRangeOptions features */
            features?: (google.protobuf.IFeatureSet|null);

            /** ExtensionRangeOptions verification */
            verification?: (google.protobuf.ExtensionRangeOptions.VerificationState|null);
        }

        /** Represents an ExtensionRangeOptions. */
        class ExtensionRangeOptions implements IExtensionRangeOptions {

            /**
             * Constructs a new ExtensionRangeOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IExtensionRangeOptions);

            /** ExtensionRangeOptions uninterpreted_option. */
            public uninterpreted_option: google.protobuf.IUninterpretedOption[];

            /** ExtensionRangeOptions declaration. */
            public declaration: google.protobuf.ExtensionRangeOptions.IDeclaration[];

            /** ExtensionRangeOptions features. */
            public features?: (google.protobuf.IFeatureSet|null);

            /** ExtensionRangeOptions verification. */
            public verification: google.protobuf.ExtensionRangeOptions.VerificationState;

            /**
             * Creates a new ExtensionRangeOptions instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ExtensionRangeOptions instance
             */
            public static create(properties?: google.protobuf.IExtensionRangeOptions): google.protobuf.ExtensionRangeOptions;

            /**
             * Encodes the specified ExtensionRangeOptions message. Does not implicitly {@link google.protobuf.ExtensionRangeOptions.verify|verify} messages.
             * @param message ExtensionRangeOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IExtensionRangeOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ExtensionRangeOptions message, length delimited. Does not implicitly {@link google.protobuf.ExtensionRangeOptions.verify|verify} messages.
             * @param message ExtensionRangeOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IExtensionRangeOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an ExtensionRangeOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ExtensionRangeOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.ExtensionRangeOptions;

            /**
             * Decodes an ExtensionRangeOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ExtensionRangeOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.ExtensionRangeOptions;

            /**
             * Verifies an ExtensionRangeOptions message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an ExtensionRangeOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ExtensionRangeOptions
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.ExtensionRangeOptions;

            /**
             * Creates a plain object from an ExtensionRangeOptions message. Also converts values to other types if specified.
             * @param message ExtensionRangeOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.ExtensionRangeOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ExtensionRangeOptions to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ExtensionRangeOptions
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace ExtensionRangeOptions {

            /** Properties of a Declaration. */
            interface IDeclaration {

                /** Declaration number */
                number?: (number|null);

                /** Declaration full_name */
                full_name?: (string|null);

                /** Declaration type */
                type?: (string|null);

                /** Declaration reserved */
                reserved?: (boolean|null);

                /** Declaration repeated */
                repeated?: (boolean|null);
            }

            /** Represents a Declaration. */
            class Declaration implements IDeclaration {

                /**
                 * Constructs a new Declaration.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: google.protobuf.ExtensionRangeOptions.IDeclaration);

                /** Declaration number. */
                public number: number;

                /** Declaration full_name. */
                public full_name: string;

                /** Declaration type. */
                public type: string;

                /** Declaration reserved. */
                public reserved: boolean;

                /** Declaration repeated. */
                public repeated: boolean;

                /**
                 * Creates a new Declaration instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Declaration instance
                 */
                public static create(properties?: google.protobuf.ExtensionRangeOptions.IDeclaration): google.protobuf.ExtensionRangeOptions.Declaration;

                /**
                 * Encodes the specified Declaration message. Does not implicitly {@link google.protobuf.ExtensionRangeOptions.Declaration.verify|verify} messages.
                 * @param message Declaration message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: google.protobuf.ExtensionRangeOptions.IDeclaration, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Declaration message, length delimited. Does not implicitly {@link google.protobuf.ExtensionRangeOptions.Declaration.verify|verify} messages.
                 * @param message Declaration message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: google.protobuf.ExtensionRangeOptions.IDeclaration, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Declaration message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Declaration
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.ExtensionRangeOptions.Declaration;

                /**
                 * Decodes a Declaration message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Declaration
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.ExtensionRangeOptions.Declaration;

                /**
                 * Verifies a Declaration message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Declaration message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Declaration
                 */
                public static fromObject(object: { [k: string]: any }): google.protobuf.ExtensionRangeOptions.Declaration;

                /**
                 * Creates a plain object from a Declaration message. Also converts values to other types if specified.
                 * @param message Declaration
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: google.protobuf.ExtensionRangeOptions.Declaration, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Declaration to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Declaration
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** VerificationState enum. */
            enum VerificationState {
                DECLARATION = 0,
                UNVERIFIED = 1
            }
        }

        /** Properties of a FieldDescriptorProto. */
        interface IFieldDescriptorProto {

            /** FieldDescriptorProto name */
            name?: (string|null);

            /** FieldDescriptorProto number */
            number?: (number|null);

            /** FieldDescriptorProto label */
            label?: (google.protobuf.FieldDescriptorProto.Label|null);

            /** FieldDescriptorProto type */
            type?: (google.protobuf.FieldDescriptorProto.Type|null);

            /** FieldDescriptorProto type_name */
            type_name?: (string|null);

            /** FieldDescriptorProto extendee */
            extendee?: (string|null);

            /** FieldDescriptorProto default_value */
            default_value?: (string|null);

            /** FieldDescriptorProto oneof_index */
            oneof_index?: (number|null);

            /** FieldDescriptorProto json_name */
            json_name?: (string|null);

            /** FieldDescriptorProto options */
            options?: (google.protobuf.IFieldOptions|null);

            /** FieldDescriptorProto proto3_optional */
            proto3_optional?: (boolean|null);
        }

        /** Represents a FieldDescriptorProto. */
        class FieldDescriptorProto implements IFieldDescriptorProto {

            /**
             * Constructs a new FieldDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IFieldDescriptorProto);

            /** FieldDescriptorProto name. */
            public name: string;

            /** FieldDescriptorProto number. */
            public number: number;

            /** FieldDescriptorProto label. */
            public label: google.protobuf.FieldDescriptorProto.Label;

            /** FieldDescriptorProto type. */
            public type: google.protobuf.FieldDescriptorProto.Type;

            /** FieldDescriptorProto type_name. */
            public type_name: string;

            /** FieldDescriptorProto extendee. */
            public extendee: string;

            /** FieldDescriptorProto default_value. */
            public default_value: string;

            /** FieldDescriptorProto oneof_index. */
            public oneof_index: number;

            /** FieldDescriptorProto json_name. */
            public json_name: string;

            /** FieldDescriptorProto options. */
            public options?: (google.protobuf.IFieldOptions|null);

            /** FieldDescriptorProto proto3_optional. */
            public proto3_optional: boolean;

            /**
             * Creates a new FieldDescriptorProto instance using the specified properties.
             * @param [properties] Properties to set
             * @returns FieldDescriptorProto instance
             */
            public static create(properties?: google.protobuf.IFieldDescriptorProto): google.protobuf.FieldDescriptorProto;

            /**
             * Encodes the specified FieldDescriptorProto message. Does not implicitly {@link google.protobuf.FieldDescriptorProto.verify|verify} messages.
             * @param message FieldDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IFieldDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified FieldDescriptorProto message, length delimited. Does not implicitly {@link google.protobuf.FieldDescriptorProto.verify|verify} messages.
             * @param message FieldDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IFieldDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a FieldDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns FieldDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FieldDescriptorProto;

            /**
             * Decodes a FieldDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns FieldDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FieldDescriptorProto;

            /**
             * Verifies a FieldDescriptorProto message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a FieldDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns FieldDescriptorProto
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.FieldDescriptorProto;

            /**
             * Creates a plain object from a FieldDescriptorProto message. Also converts values to other types if specified.
             * @param message FieldDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.FieldDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this FieldDescriptorProto to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for FieldDescriptorProto
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace FieldDescriptorProto {

            /** Type enum. */
            enum Type {
                TYPE_DOUBLE = 1,
                TYPE_FLOAT = 2,
                TYPE_INT64 = 3,
                TYPE_UINT64 = 4,
                TYPE_INT32 = 5,
                TYPE_FIXED64 = 6,
                TYPE_FIXED32 = 7,
                TYPE_BOOL = 8,
                TYPE_STRING = 9,
                TYPE_GROUP = 10,
                TYPE_MESSAGE = 11,
                TYPE_BYTES = 12,
                TYPE_UINT32 = 13,
                TYPE_ENUM = 14,
                TYPE_SFIXED32 = 15,
                TYPE_SFIXED64 = 16,
                TYPE_SINT32 = 17,
                TYPE_SINT64 = 18
            }

            /** Label enum. */
            enum Label {
                LABEL_OPTIONAL = 1,
                LABEL_REPEATED = 3,
                LABEL_REQUIRED = 2
            }
        }

        /** Properties of an OneofDescriptorProto. */
        interface IOneofDescriptorProto {

            /** OneofDescriptorProto name */
            name?: (string|null);

            /** OneofDescriptorProto options */
            options?: (google.protobuf.IOneofOptions|null);
        }

        /** Represents an OneofDescriptorProto. */
        class OneofDescriptorProto implements IOneofDescriptorProto {

            /**
             * Constructs a new OneofDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IOneofDescriptorProto);

            /** OneofDescriptorProto name. */
            public name: string;

            /** OneofDescriptorProto options. */
            public options?: (google.protobuf.IOneofOptions|null);

            /**
             * Creates a new OneofDescriptorProto instance using the specified properties.
             * @param [properties] Properties to set
             * @returns OneofDescriptorProto instance
             */
            public static create(properties?: google.protobuf.IOneofDescriptorProto): google.protobuf.OneofDescriptorProto;

            /**
             * Encodes the specified OneofDescriptorProto message. Does not implicitly {@link google.protobuf.OneofDescriptorProto.verify|verify} messages.
             * @param message OneofDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IOneofDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified OneofDescriptorProto message, length delimited. Does not implicitly {@link google.protobuf.OneofDescriptorProto.verify|verify} messages.
             * @param message OneofDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IOneofDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an OneofDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns OneofDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.OneofDescriptorProto;

            /**
             * Decodes an OneofDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns OneofDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.OneofDescriptorProto;

            /**
             * Verifies an OneofDescriptorProto message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an OneofDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns OneofDescriptorProto
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.OneofDescriptorProto;

            /**
             * Creates a plain object from an OneofDescriptorProto message. Also converts values to other types if specified.
             * @param message OneofDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.OneofDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this OneofDescriptorProto to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for OneofDescriptorProto
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an EnumDescriptorProto. */
        interface IEnumDescriptorProto {

            /** EnumDescriptorProto name */
            name?: (string|null);

            /** EnumDescriptorProto value */
            value?: (google.protobuf.IEnumValueDescriptorProto[]|null);

            /** EnumDescriptorProto options */
            options?: (google.protobuf.IEnumOptions|null);

            /** EnumDescriptorProto reserved_range */
            reserved_range?: (google.protobuf.EnumDescriptorProto.IEnumReservedRange[]|null);

            /** EnumDescriptorProto reserved_name */
            reserved_name?: (string[]|null);

            /** EnumDescriptorProto visibility */
            visibility?: (google.protobuf.SymbolVisibility|null);
        }

        /** Represents an EnumDescriptorProto. */
        class EnumDescriptorProto implements IEnumDescriptorProto {

            /**
             * Constructs a new EnumDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IEnumDescriptorProto);

            /** EnumDescriptorProto name. */
            public name: string;

            /** EnumDescriptorProto value. */
            public value: google.protobuf.IEnumValueDescriptorProto[];

            /** EnumDescriptorProto options. */
            public options?: (google.protobuf.IEnumOptions|null);

            /** EnumDescriptorProto reserved_range. */
            public reserved_range: google.protobuf.EnumDescriptorProto.IEnumReservedRange[];

            /** EnumDescriptorProto reserved_name. */
            public reserved_name: string[];

            /** EnumDescriptorProto visibility. */
            public visibility: google.protobuf.SymbolVisibility;

            /**
             * Creates a new EnumDescriptorProto instance using the specified properties.
             * @param [properties] Properties to set
             * @returns EnumDescriptorProto instance
             */
            public static create(properties?: google.protobuf.IEnumDescriptorProto): google.protobuf.EnumDescriptorProto;

            /**
             * Encodes the specified EnumDescriptorProto message. Does not implicitly {@link google.protobuf.EnumDescriptorProto.verify|verify} messages.
             * @param message EnumDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IEnumDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified EnumDescriptorProto message, length delimited. Does not implicitly {@link google.protobuf.EnumDescriptorProto.verify|verify} messages.
             * @param message EnumDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IEnumDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an EnumDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns EnumDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.EnumDescriptorProto;

            /**
             * Decodes an EnumDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns EnumDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.EnumDescriptorProto;

            /**
             * Verifies an EnumDescriptorProto message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an EnumDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns EnumDescriptorProto
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.EnumDescriptorProto;

            /**
             * Creates a plain object from an EnumDescriptorProto message. Also converts values to other types if specified.
             * @param message EnumDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.EnumDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this EnumDescriptorProto to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for EnumDescriptorProto
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace EnumDescriptorProto {

            /** Properties of an EnumReservedRange. */
            interface IEnumReservedRange {

                /** EnumReservedRange start */
                start?: (number|null);

                /** EnumReservedRange end */
                end?: (number|null);
            }

            /** Represents an EnumReservedRange. */
            class EnumReservedRange implements IEnumReservedRange {

                /**
                 * Constructs a new EnumReservedRange.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: google.protobuf.EnumDescriptorProto.IEnumReservedRange);

                /** EnumReservedRange start. */
                public start: number;

                /** EnumReservedRange end. */
                public end: number;

                /**
                 * Creates a new EnumReservedRange instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns EnumReservedRange instance
                 */
                public static create(properties?: google.protobuf.EnumDescriptorProto.IEnumReservedRange): google.protobuf.EnumDescriptorProto.EnumReservedRange;

                /**
                 * Encodes the specified EnumReservedRange message. Does not implicitly {@link google.protobuf.EnumDescriptorProto.EnumReservedRange.verify|verify} messages.
                 * @param message EnumReservedRange message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: google.protobuf.EnumDescriptorProto.IEnumReservedRange, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified EnumReservedRange message, length delimited. Does not implicitly {@link google.protobuf.EnumDescriptorProto.EnumReservedRange.verify|verify} messages.
                 * @param message EnumReservedRange message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: google.protobuf.EnumDescriptorProto.IEnumReservedRange, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an EnumReservedRange message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns EnumReservedRange
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.EnumDescriptorProto.EnumReservedRange;

                /**
                 * Decodes an EnumReservedRange message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns EnumReservedRange
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.EnumDescriptorProto.EnumReservedRange;

                /**
                 * Verifies an EnumReservedRange message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an EnumReservedRange message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns EnumReservedRange
                 */
                public static fromObject(object: { [k: string]: any }): google.protobuf.EnumDescriptorProto.EnumReservedRange;

                /**
                 * Creates a plain object from an EnumReservedRange message. Also converts values to other types if specified.
                 * @param message EnumReservedRange
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: google.protobuf.EnumDescriptorProto.EnumReservedRange, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this EnumReservedRange to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for EnumReservedRange
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of an EnumValueDescriptorProto. */
        interface IEnumValueDescriptorProto {

            /** EnumValueDescriptorProto name */
            name?: (string|null);

            /** EnumValueDescriptorProto number */
            number?: (number|null);

            /** EnumValueDescriptorProto options */
            options?: (google.protobuf.IEnumValueOptions|null);
        }

        /** Represents an EnumValueDescriptorProto. */
        class EnumValueDescriptorProto implements IEnumValueDescriptorProto {

            /**
             * Constructs a new EnumValueDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IEnumValueDescriptorProto);

            /** EnumValueDescriptorProto name. */
            public name: string;

            /** EnumValueDescriptorProto number. */
            public number: number;

            /** EnumValueDescriptorProto options. */
            public options?: (google.protobuf.IEnumValueOptions|null);

            /**
             * Creates a new EnumValueDescriptorProto instance using the specified properties.
             * @param [properties] Properties to set
             * @returns EnumValueDescriptorProto instance
             */
            public static create(properties?: google.protobuf.IEnumValueDescriptorProto): google.protobuf.EnumValueDescriptorProto;

            /**
             * Encodes the specified EnumValueDescriptorProto message. Does not implicitly {@link google.protobuf.EnumValueDescriptorProto.verify|verify} messages.
             * @param message EnumValueDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IEnumValueDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified EnumValueDescriptorProto message, length delimited. Does not implicitly {@link google.protobuf.EnumValueDescriptorProto.verify|verify} messages.
             * @param message EnumValueDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IEnumValueDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an EnumValueDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns EnumValueDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.EnumValueDescriptorProto;

            /**
             * Decodes an EnumValueDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns EnumValueDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.EnumValueDescriptorProto;

            /**
             * Verifies an EnumValueDescriptorProto message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an EnumValueDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns EnumValueDescriptorProto
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.EnumValueDescriptorProto;

            /**
             * Creates a plain object from an EnumValueDescriptorProto message. Also converts values to other types if specified.
             * @param message EnumValueDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.EnumValueDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this EnumValueDescriptorProto to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for EnumValueDescriptorProto
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ServiceDescriptorProto. */
        interface IServiceDescriptorProto {

            /** ServiceDescriptorProto name */
            name?: (string|null);

            /** ServiceDescriptorProto method */
            method?: (google.protobuf.IMethodDescriptorProto[]|null);

            /** ServiceDescriptorProto options */
            options?: (google.protobuf.IServiceOptions|null);
        }

        /** Represents a ServiceDescriptorProto. */
        class ServiceDescriptorProto implements IServiceDescriptorProto {

            /**
             * Constructs a new ServiceDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IServiceDescriptorProto);

            /** ServiceDescriptorProto name. */
            public name: string;

            /** ServiceDescriptorProto method. */
            public method: google.protobuf.IMethodDescriptorProto[];

            /** ServiceDescriptorProto options. */
            public options?: (google.protobuf.IServiceOptions|null);

            /**
             * Creates a new ServiceDescriptorProto instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ServiceDescriptorProto instance
             */
            public static create(properties?: google.protobuf.IServiceDescriptorProto): google.protobuf.ServiceDescriptorProto;

            /**
             * Encodes the specified ServiceDescriptorProto message. Does not implicitly {@link google.protobuf.ServiceDescriptorProto.verify|verify} messages.
             * @param message ServiceDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IServiceDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ServiceDescriptorProto message, length delimited. Does not implicitly {@link google.protobuf.ServiceDescriptorProto.verify|verify} messages.
             * @param message ServiceDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IServiceDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ServiceDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ServiceDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.ServiceDescriptorProto;

            /**
             * Decodes a ServiceDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ServiceDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.ServiceDescriptorProto;

            /**
             * Verifies a ServiceDescriptorProto message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ServiceDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ServiceDescriptorProto
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.ServiceDescriptorProto;

            /**
             * Creates a plain object from a ServiceDescriptorProto message. Also converts values to other types if specified.
             * @param message ServiceDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.ServiceDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ServiceDescriptorProto to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ServiceDescriptorProto
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a MethodDescriptorProto. */
        interface IMethodDescriptorProto {

            /** MethodDescriptorProto name */
            name?: (string|null);

            /** MethodDescriptorProto input_type */
            input_type?: (string|null);

            /** MethodDescriptorProto output_type */
            output_type?: (string|null);

            /** MethodDescriptorProto options */
            options?: (google.protobuf.IMethodOptions|null);

            /** MethodDescriptorProto client_streaming */
            client_streaming?: (boolean|null);

            /** MethodDescriptorProto server_streaming */
            server_streaming?: (boolean|null);
        }

        /** Represents a MethodDescriptorProto. */
        class MethodDescriptorProto implements IMethodDescriptorProto {

            /**
             * Constructs a new MethodDescriptorProto.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IMethodDescriptorProto);

            /** MethodDescriptorProto name. */
            public name: string;

            /** MethodDescriptorProto input_type. */
            public input_type: string;

            /** MethodDescriptorProto output_type. */
            public output_type: string;

            /** MethodDescriptorProto options. */
            public options?: (google.protobuf.IMethodOptions|null);

            /** MethodDescriptorProto client_streaming. */
            public client_streaming: boolean;

            /** MethodDescriptorProto server_streaming. */
            public server_streaming: boolean;

            /**
             * Creates a new MethodDescriptorProto instance using the specified properties.
             * @param [properties] Properties to set
             * @returns MethodDescriptorProto instance
             */
            public static create(properties?: google.protobuf.IMethodDescriptorProto): google.protobuf.MethodDescriptorProto;

            /**
             * Encodes the specified MethodDescriptorProto message. Does not implicitly {@link google.protobuf.MethodDescriptorProto.verify|verify} messages.
             * @param message MethodDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IMethodDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified MethodDescriptorProto message, length delimited. Does not implicitly {@link google.protobuf.MethodDescriptorProto.verify|verify} messages.
             * @param message MethodDescriptorProto message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IMethodDescriptorProto, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a MethodDescriptorProto message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns MethodDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.MethodDescriptorProto;

            /**
             * Decodes a MethodDescriptorProto message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns MethodDescriptorProto
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.MethodDescriptorProto;

            /**
             * Verifies a MethodDescriptorProto message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a MethodDescriptorProto message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns MethodDescriptorProto
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.MethodDescriptorProto;

            /**
             * Creates a plain object from a MethodDescriptorProto message. Also converts values to other types if specified.
             * @param message MethodDescriptorProto
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.MethodDescriptorProto, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this MethodDescriptorProto to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for MethodDescriptorProto
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a FileOptions. */
        interface IFileOptions {

            /** FileOptions java_package */
            java_package?: (string|null);

            /** FileOptions java_outer_classname */
            java_outer_classname?: (string|null);

            /** FileOptions java_multiple_files */
            java_multiple_files?: (boolean|null);

            /** FileOptions java_generate_equals_and_hash */
            java_generate_equals_and_hash?: (boolean|null);

            /** FileOptions java_string_check_utf8 */
            java_string_check_utf8?: (boolean|null);

            /** FileOptions optimize_for */
            optimize_for?: (google.protobuf.FileOptions.OptimizeMode|null);

            /** FileOptions go_package */
            go_package?: (string|null);

            /** FileOptions cc_generic_services */
            cc_generic_services?: (boolean|null);

            /** FileOptions java_generic_services */
            java_generic_services?: (boolean|null);

            /** FileOptions py_generic_services */
            py_generic_services?: (boolean|null);

            /** FileOptions deprecated */
            deprecated?: (boolean|null);

            /** FileOptions cc_enable_arenas */
            cc_enable_arenas?: (boolean|null);

            /** FileOptions objc_class_prefix */
            objc_class_prefix?: (string|null);

            /** FileOptions csharp_namespace */
            csharp_namespace?: (string|null);

            /** FileOptions swift_prefix */
            swift_prefix?: (string|null);

            /** FileOptions php_class_prefix */
            php_class_prefix?: (string|null);

            /** FileOptions php_namespace */
            php_namespace?: (string|null);

            /** FileOptions php_metadata_namespace */
            php_metadata_namespace?: (string|null);

            /** FileOptions ruby_package */
            ruby_package?: (string|null);

            /** FileOptions features */
            features?: (google.protobuf.IFeatureSet|null);

            /** FileOptions uninterpreted_option */
            uninterpreted_option?: (google.protobuf.IUninterpretedOption[]|null);
        }

        /** Represents a FileOptions. */
        class FileOptions implements IFileOptions {

            /**
             * Constructs a new FileOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IFileOptions);

            /** FileOptions java_package. */
            public java_package: string;

            /** FileOptions java_outer_classname. */
            public java_outer_classname: string;

            /** FileOptions java_multiple_files. */
            public java_multiple_files: boolean;

            /** FileOptions java_generate_equals_and_hash. */
            public java_generate_equals_and_hash: boolean;

            /** FileOptions java_string_check_utf8. */
            public java_string_check_utf8: boolean;

            /** FileOptions optimize_for. */
            public optimize_for: google.protobuf.FileOptions.OptimizeMode;

            /** FileOptions go_package. */
            public go_package: string;

            /** FileOptions cc_generic_services. */
            public cc_generic_services: boolean;

            /** FileOptions java_generic_services. */
            public java_generic_services: boolean;

            /** FileOptions py_generic_services. */
            public py_generic_services: boolean;

            /** FileOptions deprecated. */
            public deprecated: boolean;

            /** FileOptions cc_enable_arenas. */
            public cc_enable_arenas: boolean;

            /** FileOptions objc_class_prefix. */
            public objc_class_prefix: string;

            /** FileOptions csharp_namespace. */
            public csharp_namespace: string;

            /** FileOptions swift_prefix. */
            public swift_prefix: string;

            /** FileOptions php_class_prefix. */
            public php_class_prefix: string;

            /** FileOptions php_namespace. */
            public php_namespace: string;

            /** FileOptions php_metadata_namespace. */
            public php_metadata_namespace: string;

            /** FileOptions ruby_package. */
            public ruby_package: string;

            /** FileOptions features. */
            public features?: (google.protobuf.IFeatureSet|null);

            /** FileOptions uninterpreted_option. */
            public uninterpreted_option: google.protobuf.IUninterpretedOption[];

            /**
             * Creates a new FileOptions instance using the specified properties.
             * @param [properties] Properties to set
             * @returns FileOptions instance
             */
            public static create(properties?: google.protobuf.IFileOptions): google.protobuf.FileOptions;

            /**
             * Encodes the specified FileOptions message. Does not implicitly {@link google.protobuf.FileOptions.verify|verify} messages.
             * @param message FileOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IFileOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified FileOptions message, length delimited. Does not implicitly {@link google.protobuf.FileOptions.verify|verify} messages.
             * @param message FileOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IFileOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a FileOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns FileOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FileOptions;

            /**
             * Decodes a FileOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns FileOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FileOptions;

            /**
             * Verifies a FileOptions message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a FileOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns FileOptions
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.FileOptions;

            /**
             * Creates a plain object from a FileOptions message. Also converts values to other types if specified.
             * @param message FileOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.FileOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this FileOptions to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for FileOptions
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace FileOptions {

            /** OptimizeMode enum. */
            enum OptimizeMode {
                SPEED = 1,
                CODE_SIZE = 2,
                LITE_RUNTIME = 3
            }
        }

        /** Properties of a MessageOptions. */
        interface IMessageOptions {

            /** MessageOptions message_set_wire_format */
            message_set_wire_format?: (boolean|null);

            /** MessageOptions no_standard_descriptor_accessor */
            no_standard_descriptor_accessor?: (boolean|null);

            /** MessageOptions deprecated */
            deprecated?: (boolean|null);

            /** MessageOptions map_entry */
            map_entry?: (boolean|null);

            /** MessageOptions deprecated_legacy_json_field_conflicts */
            deprecated_legacy_json_field_conflicts?: (boolean|null);

            /** MessageOptions features */
            features?: (google.protobuf.IFeatureSet|null);

            /** MessageOptions uninterpreted_option */
            uninterpreted_option?: (google.protobuf.IUninterpretedOption[]|null);

            /** MessageOptions .validate.disabled */
            ".validate.disabled"?: (boolean|null);

            /** MessageOptions .validate.ignored */
            ".validate.ignored"?: (boolean|null);
        }

        /** Represents a MessageOptions. */
        class MessageOptions implements IMessageOptions {

            /**
             * Constructs a new MessageOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IMessageOptions);

            /** MessageOptions message_set_wire_format. */
            public message_set_wire_format: boolean;

            /** MessageOptions no_standard_descriptor_accessor. */
            public no_standard_descriptor_accessor: boolean;

            /** MessageOptions deprecated. */
            public deprecated: boolean;

            /** MessageOptions map_entry. */
            public map_entry: boolean;

            /** MessageOptions deprecated_legacy_json_field_conflicts. */
            public deprecated_legacy_json_field_conflicts: boolean;

            /** MessageOptions features. */
            public features?: (google.protobuf.IFeatureSet|null);

            /** MessageOptions uninterpreted_option. */
            public uninterpreted_option: google.protobuf.IUninterpretedOption[];

            /**
             * Creates a new MessageOptions instance using the specified properties.
             * @param [properties] Properties to set
             * @returns MessageOptions instance
             */
            public static create(properties?: google.protobuf.IMessageOptions): google.protobuf.MessageOptions;

            /**
             * Encodes the specified MessageOptions message. Does not implicitly {@link google.protobuf.MessageOptions.verify|verify} messages.
             * @param message MessageOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IMessageOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified MessageOptions message, length delimited. Does not implicitly {@link google.protobuf.MessageOptions.verify|verify} messages.
             * @param message MessageOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IMessageOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a MessageOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns MessageOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.MessageOptions;

            /**
             * Decodes a MessageOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns MessageOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.MessageOptions;

            /**
             * Verifies a MessageOptions message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a MessageOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns MessageOptions
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.MessageOptions;

            /**
             * Creates a plain object from a MessageOptions message. Also converts values to other types if specified.
             * @param message MessageOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.MessageOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this MessageOptions to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for MessageOptions
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a FieldOptions. */
        interface IFieldOptions {

            /** FieldOptions ctype */
            ctype?: (google.protobuf.FieldOptions.CType|null);

            /** FieldOptions packed */
            packed?: (boolean|null);

            /** FieldOptions jstype */
            jstype?: (google.protobuf.FieldOptions.JSType|null);

            /** FieldOptions lazy */
            lazy?: (boolean|null);

            /** FieldOptions unverified_lazy */
            unverified_lazy?: (boolean|null);

            /** FieldOptions deprecated */
            deprecated?: (boolean|null);

            /** FieldOptions weak */
            weak?: (boolean|null);

            /** FieldOptions debug_redact */
            debug_redact?: (boolean|null);

            /** FieldOptions retention */
            retention?: (google.protobuf.FieldOptions.OptionRetention|null);

            /** FieldOptions targets */
            targets?: (google.protobuf.FieldOptions.OptionTargetType[]|null);

            /** FieldOptions edition_defaults */
            edition_defaults?: (google.protobuf.FieldOptions.IEditionDefault[]|null);

            /** FieldOptions features */
            features?: (google.protobuf.IFeatureSet|null);

            /** FieldOptions feature_support */
            feature_support?: (google.protobuf.FieldOptions.IFeatureSupport|null);

            /** FieldOptions uninterpreted_option */
            uninterpreted_option?: (google.protobuf.IUninterpretedOption[]|null);

            /** FieldOptions .validate.rules */
            ".validate.rules"?: (validate.IFieldRules|null);
        }

        /** Represents a FieldOptions. */
        class FieldOptions implements IFieldOptions {

            /**
             * Constructs a new FieldOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IFieldOptions);

            /** FieldOptions ctype. */
            public ctype: google.protobuf.FieldOptions.CType;

            /** FieldOptions packed. */
            public packed: boolean;

            /** FieldOptions jstype. */
            public jstype: google.protobuf.FieldOptions.JSType;

            /** FieldOptions lazy. */
            public lazy: boolean;

            /** FieldOptions unverified_lazy. */
            public unverified_lazy: boolean;

            /** FieldOptions deprecated. */
            public deprecated: boolean;

            /** FieldOptions weak. */
            public weak: boolean;

            /** FieldOptions debug_redact. */
            public debug_redact: boolean;

            /** FieldOptions retention. */
            public retention: google.protobuf.FieldOptions.OptionRetention;

            /** FieldOptions targets. */
            public targets: google.protobuf.FieldOptions.OptionTargetType[];

            /** FieldOptions edition_defaults. */
            public edition_defaults: google.protobuf.FieldOptions.IEditionDefault[];

            /** FieldOptions features. */
            public features?: (google.protobuf.IFeatureSet|null);

            /** FieldOptions feature_support. */
            public feature_support?: (google.protobuf.FieldOptions.IFeatureSupport|null);

            /** FieldOptions uninterpreted_option. */
            public uninterpreted_option: google.protobuf.IUninterpretedOption[];

            /**
             * Creates a new FieldOptions instance using the specified properties.
             * @param [properties] Properties to set
             * @returns FieldOptions instance
             */
            public static create(properties?: google.protobuf.IFieldOptions): google.protobuf.FieldOptions;

            /**
             * Encodes the specified FieldOptions message. Does not implicitly {@link google.protobuf.FieldOptions.verify|verify} messages.
             * @param message FieldOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IFieldOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified FieldOptions message, length delimited. Does not implicitly {@link google.protobuf.FieldOptions.verify|verify} messages.
             * @param message FieldOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IFieldOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a FieldOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns FieldOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FieldOptions;

            /**
             * Decodes a FieldOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns FieldOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FieldOptions;

            /**
             * Verifies a FieldOptions message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a FieldOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns FieldOptions
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.FieldOptions;

            /**
             * Creates a plain object from a FieldOptions message. Also converts values to other types if specified.
             * @param message FieldOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.FieldOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this FieldOptions to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for FieldOptions
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace FieldOptions {

            /** CType enum. */
            enum CType {
                STRING = 0,
                CORD = 1,
                STRING_PIECE = 2
            }

            /** JSType enum. */
            enum JSType {
                JS_NORMAL = 0,
                JS_STRING = 1,
                JS_NUMBER = 2
            }

            /** OptionRetention enum. */
            enum OptionRetention {
                RETENTION_UNKNOWN = 0,
                RETENTION_RUNTIME = 1,
                RETENTION_SOURCE = 2
            }

            /** OptionTargetType enum. */
            enum OptionTargetType {
                TARGET_TYPE_UNKNOWN = 0,
                TARGET_TYPE_FILE = 1,
                TARGET_TYPE_EXTENSION_RANGE = 2,
                TARGET_TYPE_MESSAGE = 3,
                TARGET_TYPE_FIELD = 4,
                TARGET_TYPE_ONEOF = 5,
                TARGET_TYPE_ENUM = 6,
                TARGET_TYPE_ENUM_ENTRY = 7,
                TARGET_TYPE_SERVICE = 8,
                TARGET_TYPE_METHOD = 9
            }

            /** Properties of an EditionDefault. */
            interface IEditionDefault {

                /** EditionDefault edition */
                edition?: (google.protobuf.Edition|null);

                /** EditionDefault value */
                value?: (string|null);
            }

            /** Represents an EditionDefault. */
            class EditionDefault implements IEditionDefault {

                /**
                 * Constructs a new EditionDefault.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: google.protobuf.FieldOptions.IEditionDefault);

                /** EditionDefault edition. */
                public edition: google.protobuf.Edition;

                /** EditionDefault value. */
                public value: string;

                /**
                 * Creates a new EditionDefault instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns EditionDefault instance
                 */
                public static create(properties?: google.protobuf.FieldOptions.IEditionDefault): google.protobuf.FieldOptions.EditionDefault;

                /**
                 * Encodes the specified EditionDefault message. Does not implicitly {@link google.protobuf.FieldOptions.EditionDefault.verify|verify} messages.
                 * @param message EditionDefault message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: google.protobuf.FieldOptions.IEditionDefault, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified EditionDefault message, length delimited. Does not implicitly {@link google.protobuf.FieldOptions.EditionDefault.verify|verify} messages.
                 * @param message EditionDefault message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: google.protobuf.FieldOptions.IEditionDefault, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an EditionDefault message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns EditionDefault
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FieldOptions.EditionDefault;

                /**
                 * Decodes an EditionDefault message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns EditionDefault
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FieldOptions.EditionDefault;

                /**
                 * Verifies an EditionDefault message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an EditionDefault message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns EditionDefault
                 */
                public static fromObject(object: { [k: string]: any }): google.protobuf.FieldOptions.EditionDefault;

                /**
                 * Creates a plain object from an EditionDefault message. Also converts values to other types if specified.
                 * @param message EditionDefault
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: google.protobuf.FieldOptions.EditionDefault, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this EditionDefault to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for EditionDefault
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            /** Properties of a FeatureSupport. */
            interface IFeatureSupport {

                /** FeatureSupport edition_introduced */
                edition_introduced?: (google.protobuf.Edition|null);

                /** FeatureSupport edition_deprecated */
                edition_deprecated?: (google.protobuf.Edition|null);

                /** FeatureSupport deprecation_warning */
                deprecation_warning?: (string|null);

                /** FeatureSupport edition_removed */
                edition_removed?: (google.protobuf.Edition|null);
            }

            /** Represents a FeatureSupport. */
            class FeatureSupport implements IFeatureSupport {

                /**
                 * Constructs a new FeatureSupport.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: google.protobuf.FieldOptions.IFeatureSupport);

                /** FeatureSupport edition_introduced. */
                public edition_introduced: google.protobuf.Edition;

                /** FeatureSupport edition_deprecated. */
                public edition_deprecated: google.protobuf.Edition;

                /** FeatureSupport deprecation_warning. */
                public deprecation_warning: string;

                /** FeatureSupport edition_removed. */
                public edition_removed: google.protobuf.Edition;

                /**
                 * Creates a new FeatureSupport instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns FeatureSupport instance
                 */
                public static create(properties?: google.protobuf.FieldOptions.IFeatureSupport): google.protobuf.FieldOptions.FeatureSupport;

                /**
                 * Encodes the specified FeatureSupport message. Does not implicitly {@link google.protobuf.FieldOptions.FeatureSupport.verify|verify} messages.
                 * @param message FeatureSupport message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: google.protobuf.FieldOptions.IFeatureSupport, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified FeatureSupport message, length delimited. Does not implicitly {@link google.protobuf.FieldOptions.FeatureSupport.verify|verify} messages.
                 * @param message FeatureSupport message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: google.protobuf.FieldOptions.IFeatureSupport, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a FeatureSupport message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns FeatureSupport
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FieldOptions.FeatureSupport;

                /**
                 * Decodes a FeatureSupport message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns FeatureSupport
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FieldOptions.FeatureSupport;

                /**
                 * Verifies a FeatureSupport message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a FeatureSupport message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns FeatureSupport
                 */
                public static fromObject(object: { [k: string]: any }): google.protobuf.FieldOptions.FeatureSupport;

                /**
                 * Creates a plain object from a FeatureSupport message. Also converts values to other types if specified.
                 * @param message FeatureSupport
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: google.protobuf.FieldOptions.FeatureSupport, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this FeatureSupport to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for FeatureSupport
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of an OneofOptions. */
        interface IOneofOptions {

            /** OneofOptions features */
            features?: (google.protobuf.IFeatureSet|null);

            /** OneofOptions uninterpreted_option */
            uninterpreted_option?: (google.protobuf.IUninterpretedOption[]|null);

            /** OneofOptions .validate.required */
            ".validate.required"?: (boolean|null);
        }

        /** Represents an OneofOptions. */
        class OneofOptions implements IOneofOptions {

            /**
             * Constructs a new OneofOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IOneofOptions);

            /** OneofOptions features. */
            public features?: (google.protobuf.IFeatureSet|null);

            /** OneofOptions uninterpreted_option. */
            public uninterpreted_option: google.protobuf.IUninterpretedOption[];

            /**
             * Creates a new OneofOptions instance using the specified properties.
             * @param [properties] Properties to set
             * @returns OneofOptions instance
             */
            public static create(properties?: google.protobuf.IOneofOptions): google.protobuf.OneofOptions;

            /**
             * Encodes the specified OneofOptions message. Does not implicitly {@link google.protobuf.OneofOptions.verify|verify} messages.
             * @param message OneofOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IOneofOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified OneofOptions message, length delimited. Does not implicitly {@link google.protobuf.OneofOptions.verify|verify} messages.
             * @param message OneofOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IOneofOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an OneofOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns OneofOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.OneofOptions;

            /**
             * Decodes an OneofOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns OneofOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.OneofOptions;

            /**
             * Verifies an OneofOptions message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an OneofOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns OneofOptions
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.OneofOptions;

            /**
             * Creates a plain object from an OneofOptions message. Also converts values to other types if specified.
             * @param message OneofOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.OneofOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this OneofOptions to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for OneofOptions
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an EnumOptions. */
        interface IEnumOptions {

            /** EnumOptions allow_alias */
            allow_alias?: (boolean|null);

            /** EnumOptions deprecated */
            deprecated?: (boolean|null);

            /** EnumOptions deprecated_legacy_json_field_conflicts */
            deprecated_legacy_json_field_conflicts?: (boolean|null);

            /** EnumOptions features */
            features?: (google.protobuf.IFeatureSet|null);

            /** EnumOptions uninterpreted_option */
            uninterpreted_option?: (google.protobuf.IUninterpretedOption[]|null);
        }

        /** Represents an EnumOptions. */
        class EnumOptions implements IEnumOptions {

            /**
             * Constructs a new EnumOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IEnumOptions);

            /** EnumOptions allow_alias. */
            public allow_alias: boolean;

            /** EnumOptions deprecated. */
            public deprecated: boolean;

            /** EnumOptions deprecated_legacy_json_field_conflicts. */
            public deprecated_legacy_json_field_conflicts: boolean;

            /** EnumOptions features. */
            public features?: (google.protobuf.IFeatureSet|null);

            /** EnumOptions uninterpreted_option. */
            public uninterpreted_option: google.protobuf.IUninterpretedOption[];

            /**
             * Creates a new EnumOptions instance using the specified properties.
             * @param [properties] Properties to set
             * @returns EnumOptions instance
             */
            public static create(properties?: google.protobuf.IEnumOptions): google.protobuf.EnumOptions;

            /**
             * Encodes the specified EnumOptions message. Does not implicitly {@link google.protobuf.EnumOptions.verify|verify} messages.
             * @param message EnumOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IEnumOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified EnumOptions message, length delimited. Does not implicitly {@link google.protobuf.EnumOptions.verify|verify} messages.
             * @param message EnumOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IEnumOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an EnumOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns EnumOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.EnumOptions;

            /**
             * Decodes an EnumOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns EnumOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.EnumOptions;

            /**
             * Verifies an EnumOptions message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an EnumOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns EnumOptions
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.EnumOptions;

            /**
             * Creates a plain object from an EnumOptions message. Also converts values to other types if specified.
             * @param message EnumOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.EnumOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this EnumOptions to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for EnumOptions
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an EnumValueOptions. */
        interface IEnumValueOptions {

            /** EnumValueOptions deprecated */
            deprecated?: (boolean|null);

            /** EnumValueOptions features */
            features?: (google.protobuf.IFeatureSet|null);

            /** EnumValueOptions debug_redact */
            debug_redact?: (boolean|null);

            /** EnumValueOptions feature_support */
            feature_support?: (google.protobuf.FieldOptions.IFeatureSupport|null);

            /** EnumValueOptions uninterpreted_option */
            uninterpreted_option?: (google.protobuf.IUninterpretedOption[]|null);
        }

        /** Represents an EnumValueOptions. */
        class EnumValueOptions implements IEnumValueOptions {

            /**
             * Constructs a new EnumValueOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IEnumValueOptions);

            /** EnumValueOptions deprecated. */
            public deprecated: boolean;

            /** EnumValueOptions features. */
            public features?: (google.protobuf.IFeatureSet|null);

            /** EnumValueOptions debug_redact. */
            public debug_redact: boolean;

            /** EnumValueOptions feature_support. */
            public feature_support?: (google.protobuf.FieldOptions.IFeatureSupport|null);

            /** EnumValueOptions uninterpreted_option. */
            public uninterpreted_option: google.protobuf.IUninterpretedOption[];

            /**
             * Creates a new EnumValueOptions instance using the specified properties.
             * @param [properties] Properties to set
             * @returns EnumValueOptions instance
             */
            public static create(properties?: google.protobuf.IEnumValueOptions): google.protobuf.EnumValueOptions;

            /**
             * Encodes the specified EnumValueOptions message. Does not implicitly {@link google.protobuf.EnumValueOptions.verify|verify} messages.
             * @param message EnumValueOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IEnumValueOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified EnumValueOptions message, length delimited. Does not implicitly {@link google.protobuf.EnumValueOptions.verify|verify} messages.
             * @param message EnumValueOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IEnumValueOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an EnumValueOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns EnumValueOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.EnumValueOptions;

            /**
             * Decodes an EnumValueOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns EnumValueOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.EnumValueOptions;

            /**
             * Verifies an EnumValueOptions message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an EnumValueOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns EnumValueOptions
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.EnumValueOptions;

            /**
             * Creates a plain object from an EnumValueOptions message. Also converts values to other types if specified.
             * @param message EnumValueOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.EnumValueOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this EnumValueOptions to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for EnumValueOptions
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ServiceOptions. */
        interface IServiceOptions {

            /** ServiceOptions features */
            features?: (google.protobuf.IFeatureSet|null);

            /** ServiceOptions deprecated */
            deprecated?: (boolean|null);

            /** ServiceOptions uninterpreted_option */
            uninterpreted_option?: (google.protobuf.IUninterpretedOption[]|null);
        }

        /** Represents a ServiceOptions. */
        class ServiceOptions implements IServiceOptions {

            /**
             * Constructs a new ServiceOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IServiceOptions);

            /** ServiceOptions features. */
            public features?: (google.protobuf.IFeatureSet|null);

            /** ServiceOptions deprecated. */
            public deprecated: boolean;

            /** ServiceOptions uninterpreted_option. */
            public uninterpreted_option: google.protobuf.IUninterpretedOption[];

            /**
             * Creates a new ServiceOptions instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ServiceOptions instance
             */
            public static create(properties?: google.protobuf.IServiceOptions): google.protobuf.ServiceOptions;

            /**
             * Encodes the specified ServiceOptions message. Does not implicitly {@link google.protobuf.ServiceOptions.verify|verify} messages.
             * @param message ServiceOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IServiceOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ServiceOptions message, length delimited. Does not implicitly {@link google.protobuf.ServiceOptions.verify|verify} messages.
             * @param message ServiceOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IServiceOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ServiceOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ServiceOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.ServiceOptions;

            /**
             * Decodes a ServiceOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ServiceOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.ServiceOptions;

            /**
             * Verifies a ServiceOptions message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ServiceOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ServiceOptions
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.ServiceOptions;

            /**
             * Creates a plain object from a ServiceOptions message. Also converts values to other types if specified.
             * @param message ServiceOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.ServiceOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ServiceOptions to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ServiceOptions
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a MethodOptions. */
        interface IMethodOptions {

            /** MethodOptions deprecated */
            deprecated?: (boolean|null);

            /** MethodOptions idempotency_level */
            idempotency_level?: (google.protobuf.MethodOptions.IdempotencyLevel|null);

            /** MethodOptions features */
            features?: (google.protobuf.IFeatureSet|null);

            /** MethodOptions uninterpreted_option */
            uninterpreted_option?: (google.protobuf.IUninterpretedOption[]|null);

            /** MethodOptions .google.api.http */
            ".google.api.http"?: (google.api.IHttpRule|null);
        }

        /** Represents a MethodOptions. */
        class MethodOptions implements IMethodOptions {

            /**
             * Constructs a new MethodOptions.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IMethodOptions);

            /** MethodOptions deprecated. */
            public deprecated: boolean;

            /** MethodOptions idempotency_level. */
            public idempotency_level: google.protobuf.MethodOptions.IdempotencyLevel;

            /** MethodOptions features. */
            public features?: (google.protobuf.IFeatureSet|null);

            /** MethodOptions uninterpreted_option. */
            public uninterpreted_option: google.protobuf.IUninterpretedOption[];

            /**
             * Creates a new MethodOptions instance using the specified properties.
             * @param [properties] Properties to set
             * @returns MethodOptions instance
             */
            public static create(properties?: google.protobuf.IMethodOptions): google.protobuf.MethodOptions;

            /**
             * Encodes the specified MethodOptions message. Does not implicitly {@link google.protobuf.MethodOptions.verify|verify} messages.
             * @param message MethodOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IMethodOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified MethodOptions message, length delimited. Does not implicitly {@link google.protobuf.MethodOptions.verify|verify} messages.
             * @param message MethodOptions message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IMethodOptions, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a MethodOptions message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns MethodOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.MethodOptions;

            /**
             * Decodes a MethodOptions message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns MethodOptions
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.MethodOptions;

            /**
             * Verifies a MethodOptions message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a MethodOptions message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns MethodOptions
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.MethodOptions;

            /**
             * Creates a plain object from a MethodOptions message. Also converts values to other types if specified.
             * @param message MethodOptions
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.MethodOptions, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this MethodOptions to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for MethodOptions
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace MethodOptions {

            /** IdempotencyLevel enum. */
            enum IdempotencyLevel {
                IDEMPOTENCY_UNKNOWN = 0,
                NO_SIDE_EFFECTS = 1,
                IDEMPOTENT = 2
            }
        }

        /** Properties of an UninterpretedOption. */
        interface IUninterpretedOption {

            /** UninterpretedOption name */
            name?: (google.protobuf.UninterpretedOption.INamePart[]|null);

            /** UninterpretedOption identifier_value */
            identifier_value?: (string|null);

            /** UninterpretedOption positive_int_value */
            positive_int_value?: (number|Long|null);

            /** UninterpretedOption negative_int_value */
            negative_int_value?: (number|Long|null);

            /** UninterpretedOption double_value */
            double_value?: (number|null);

            /** UninterpretedOption string_value */
            string_value?: (Uint8Array|null);

            /** UninterpretedOption aggregate_value */
            aggregate_value?: (string|null);
        }

        /** Represents an UninterpretedOption. */
        class UninterpretedOption implements IUninterpretedOption {

            /**
             * Constructs a new UninterpretedOption.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IUninterpretedOption);

            /** UninterpretedOption name. */
            public name: google.protobuf.UninterpretedOption.INamePart[];

            /** UninterpretedOption identifier_value. */
            public identifier_value: string;

            /** UninterpretedOption positive_int_value. */
            public positive_int_value: (number|Long);

            /** UninterpretedOption negative_int_value. */
            public negative_int_value: (number|Long);

            /** UninterpretedOption double_value. */
            public double_value: number;

            /** UninterpretedOption string_value. */
            public string_value: Uint8Array;

            /** UninterpretedOption aggregate_value. */
            public aggregate_value: string;

            /**
             * Creates a new UninterpretedOption instance using the specified properties.
             * @param [properties] Properties to set
             * @returns UninterpretedOption instance
             */
            public static create(properties?: google.protobuf.IUninterpretedOption): google.protobuf.UninterpretedOption;

            /**
             * Encodes the specified UninterpretedOption message. Does not implicitly {@link google.protobuf.UninterpretedOption.verify|verify} messages.
             * @param message UninterpretedOption message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IUninterpretedOption, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified UninterpretedOption message, length delimited. Does not implicitly {@link google.protobuf.UninterpretedOption.verify|verify} messages.
             * @param message UninterpretedOption message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IUninterpretedOption, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an UninterpretedOption message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns UninterpretedOption
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.UninterpretedOption;

            /**
             * Decodes an UninterpretedOption message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns UninterpretedOption
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.UninterpretedOption;

            /**
             * Verifies an UninterpretedOption message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an UninterpretedOption message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns UninterpretedOption
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.UninterpretedOption;

            /**
             * Creates a plain object from an UninterpretedOption message. Also converts values to other types if specified.
             * @param message UninterpretedOption
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.UninterpretedOption, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this UninterpretedOption to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for UninterpretedOption
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace UninterpretedOption {

            /** Properties of a NamePart. */
            interface INamePart {

                /** NamePart name_part */
                name_part: string;

                /** NamePart is_extension */
                is_extension: boolean;
            }

            /** Represents a NamePart. */
            class NamePart implements INamePart {

                /**
                 * Constructs a new NamePart.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: google.protobuf.UninterpretedOption.INamePart);

                /** NamePart name_part. */
                public name_part: string;

                /** NamePart is_extension. */
                public is_extension: boolean;

                /**
                 * Creates a new NamePart instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns NamePart instance
                 */
                public static create(properties?: google.protobuf.UninterpretedOption.INamePart): google.protobuf.UninterpretedOption.NamePart;

                /**
                 * Encodes the specified NamePart message. Does not implicitly {@link google.protobuf.UninterpretedOption.NamePart.verify|verify} messages.
                 * @param message NamePart message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: google.protobuf.UninterpretedOption.INamePart, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified NamePart message, length delimited. Does not implicitly {@link google.protobuf.UninterpretedOption.NamePart.verify|verify} messages.
                 * @param message NamePart message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: google.protobuf.UninterpretedOption.INamePart, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a NamePart message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns NamePart
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.UninterpretedOption.NamePart;

                /**
                 * Decodes a NamePart message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns NamePart
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.UninterpretedOption.NamePart;

                /**
                 * Verifies a NamePart message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a NamePart message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns NamePart
                 */
                public static fromObject(object: { [k: string]: any }): google.protobuf.UninterpretedOption.NamePart;

                /**
                 * Creates a plain object from a NamePart message. Also converts values to other types if specified.
                 * @param message NamePart
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: google.protobuf.UninterpretedOption.NamePart, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this NamePart to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for NamePart
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a FeatureSet. */
        interface IFeatureSet {

            /** FeatureSet field_presence */
            field_presence?: (google.protobuf.FeatureSet.FieldPresence|null);

            /** FeatureSet enum_type */
            enum_type?: (google.protobuf.FeatureSet.EnumType|null);

            /** FeatureSet repeated_field_encoding */
            repeated_field_encoding?: (google.protobuf.FeatureSet.RepeatedFieldEncoding|null);

            /** FeatureSet utf8_validation */
            utf8_validation?: (google.protobuf.FeatureSet.Utf8Validation|null);

            /** FeatureSet message_encoding */
            message_encoding?: (google.protobuf.FeatureSet.MessageEncoding|null);

            /** FeatureSet json_format */
            json_format?: (google.protobuf.FeatureSet.JsonFormat|null);

            /** FeatureSet enforce_naming_style */
            enforce_naming_style?: (google.protobuf.FeatureSet.EnforceNamingStyle|null);

            /** FeatureSet default_symbol_visibility */
            default_symbol_visibility?: (google.protobuf.FeatureSet.VisibilityFeature.DefaultSymbolVisibility|null);
        }

        /** Represents a FeatureSet. */
        class FeatureSet implements IFeatureSet {

            /**
             * Constructs a new FeatureSet.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IFeatureSet);

            /** FeatureSet field_presence. */
            public field_presence: google.protobuf.FeatureSet.FieldPresence;

            /** FeatureSet enum_type. */
            public enum_type: google.protobuf.FeatureSet.EnumType;

            /** FeatureSet repeated_field_encoding. */
            public repeated_field_encoding: google.protobuf.FeatureSet.RepeatedFieldEncoding;

            /** FeatureSet utf8_validation. */
            public utf8_validation: google.protobuf.FeatureSet.Utf8Validation;

            /** FeatureSet message_encoding. */
            public message_encoding: google.protobuf.FeatureSet.MessageEncoding;

            /** FeatureSet json_format. */
            public json_format: google.protobuf.FeatureSet.JsonFormat;

            /** FeatureSet enforce_naming_style. */
            public enforce_naming_style: google.protobuf.FeatureSet.EnforceNamingStyle;

            /** FeatureSet default_symbol_visibility. */
            public default_symbol_visibility: google.protobuf.FeatureSet.VisibilityFeature.DefaultSymbolVisibility;

            /**
             * Creates a new FeatureSet instance using the specified properties.
             * @param [properties] Properties to set
             * @returns FeatureSet instance
             */
            public static create(properties?: google.protobuf.IFeatureSet): google.protobuf.FeatureSet;

            /**
             * Encodes the specified FeatureSet message. Does not implicitly {@link google.protobuf.FeatureSet.verify|verify} messages.
             * @param message FeatureSet message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IFeatureSet, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified FeatureSet message, length delimited. Does not implicitly {@link google.protobuf.FeatureSet.verify|verify} messages.
             * @param message FeatureSet message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IFeatureSet, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a FeatureSet message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns FeatureSet
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FeatureSet;

            /**
             * Decodes a FeatureSet message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns FeatureSet
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FeatureSet;

            /**
             * Verifies a FeatureSet message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a FeatureSet message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns FeatureSet
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.FeatureSet;

            /**
             * Creates a plain object from a FeatureSet message. Also converts values to other types if specified.
             * @param message FeatureSet
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.FeatureSet, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this FeatureSet to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for FeatureSet
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace FeatureSet {

            /** FieldPresence enum. */
            enum FieldPresence {
                FIELD_PRESENCE_UNKNOWN = 0,
                EXPLICIT = 1,
                IMPLICIT = 2,
                LEGACY_REQUIRED = 3
            }

            /** EnumType enum. */
            enum EnumType {
                ENUM_TYPE_UNKNOWN = 0,
                OPEN = 1,
                CLOSED = 2
            }

            /** RepeatedFieldEncoding enum. */
            enum RepeatedFieldEncoding {
                REPEATED_FIELD_ENCODING_UNKNOWN = 0,
                PACKED = 1,
                EXPANDED = 2
            }

            /** Utf8Validation enum. */
            enum Utf8Validation {
                UTF8_VALIDATION_UNKNOWN = 0,
                VERIFY = 2,
                NONE = 3
            }

            /** MessageEncoding enum. */
            enum MessageEncoding {
                MESSAGE_ENCODING_UNKNOWN = 0,
                LENGTH_PREFIXED = 1,
                DELIMITED = 2
            }

            /** JsonFormat enum. */
            enum JsonFormat {
                JSON_FORMAT_UNKNOWN = 0,
                ALLOW = 1,
                LEGACY_BEST_EFFORT = 2
            }

            /** EnforceNamingStyle enum. */
            enum EnforceNamingStyle {
                ENFORCE_NAMING_STYLE_UNKNOWN = 0,
                STYLE2024 = 1,
                STYLE_LEGACY = 2
            }

            /** Properties of a VisibilityFeature. */
            interface IVisibilityFeature {
            }

            /** Represents a VisibilityFeature. */
            class VisibilityFeature implements IVisibilityFeature {

                /**
                 * Constructs a new VisibilityFeature.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: google.protobuf.FeatureSet.IVisibilityFeature);

                /**
                 * Creates a new VisibilityFeature instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns VisibilityFeature instance
                 */
                public static create(properties?: google.protobuf.FeatureSet.IVisibilityFeature): google.protobuf.FeatureSet.VisibilityFeature;

                /**
                 * Encodes the specified VisibilityFeature message. Does not implicitly {@link google.protobuf.FeatureSet.VisibilityFeature.verify|verify} messages.
                 * @param message VisibilityFeature message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: google.protobuf.FeatureSet.IVisibilityFeature, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified VisibilityFeature message, length delimited. Does not implicitly {@link google.protobuf.FeatureSet.VisibilityFeature.verify|verify} messages.
                 * @param message VisibilityFeature message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: google.protobuf.FeatureSet.IVisibilityFeature, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a VisibilityFeature message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns VisibilityFeature
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FeatureSet.VisibilityFeature;

                /**
                 * Decodes a VisibilityFeature message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns VisibilityFeature
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FeatureSet.VisibilityFeature;

                /**
                 * Verifies a VisibilityFeature message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a VisibilityFeature message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns VisibilityFeature
                 */
                public static fromObject(object: { [k: string]: any }): google.protobuf.FeatureSet.VisibilityFeature;

                /**
                 * Creates a plain object from a VisibilityFeature message. Also converts values to other types if specified.
                 * @param message VisibilityFeature
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: google.protobuf.FeatureSet.VisibilityFeature, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this VisibilityFeature to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for VisibilityFeature
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            namespace VisibilityFeature {

                /** DefaultSymbolVisibility enum. */
                enum DefaultSymbolVisibility {
                    DEFAULT_SYMBOL_VISIBILITY_UNKNOWN = 0,
                    EXPORT_ALL = 1,
                    EXPORT_TOP_LEVEL = 2,
                    LOCAL_ALL = 3,
                    STRICT = 4
                }
            }
        }

        /** Properties of a FeatureSetDefaults. */
        interface IFeatureSetDefaults {

            /** FeatureSetDefaults defaults */
            defaults?: (google.protobuf.FeatureSetDefaults.IFeatureSetEditionDefault[]|null);

            /** FeatureSetDefaults minimum_edition */
            minimum_edition?: (google.protobuf.Edition|null);

            /** FeatureSetDefaults maximum_edition */
            maximum_edition?: (google.protobuf.Edition|null);
        }

        /** Represents a FeatureSetDefaults. */
        class FeatureSetDefaults implements IFeatureSetDefaults {

            /**
             * Constructs a new FeatureSetDefaults.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IFeatureSetDefaults);

            /** FeatureSetDefaults defaults. */
            public defaults: google.protobuf.FeatureSetDefaults.IFeatureSetEditionDefault[];

            /** FeatureSetDefaults minimum_edition. */
            public minimum_edition: google.protobuf.Edition;

            /** FeatureSetDefaults maximum_edition. */
            public maximum_edition: google.protobuf.Edition;

            /**
             * Creates a new FeatureSetDefaults instance using the specified properties.
             * @param [properties] Properties to set
             * @returns FeatureSetDefaults instance
             */
            public static create(properties?: google.protobuf.IFeatureSetDefaults): google.protobuf.FeatureSetDefaults;

            /**
             * Encodes the specified FeatureSetDefaults message. Does not implicitly {@link google.protobuf.FeatureSetDefaults.verify|verify} messages.
             * @param message FeatureSetDefaults message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IFeatureSetDefaults, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified FeatureSetDefaults message, length delimited. Does not implicitly {@link google.protobuf.FeatureSetDefaults.verify|verify} messages.
             * @param message FeatureSetDefaults message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IFeatureSetDefaults, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a FeatureSetDefaults message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns FeatureSetDefaults
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FeatureSetDefaults;

            /**
             * Decodes a FeatureSetDefaults message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns FeatureSetDefaults
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FeatureSetDefaults;

            /**
             * Verifies a FeatureSetDefaults message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a FeatureSetDefaults message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns FeatureSetDefaults
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.FeatureSetDefaults;

            /**
             * Creates a plain object from a FeatureSetDefaults message. Also converts values to other types if specified.
             * @param message FeatureSetDefaults
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.FeatureSetDefaults, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this FeatureSetDefaults to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for FeatureSetDefaults
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace FeatureSetDefaults {

            /** Properties of a FeatureSetEditionDefault. */
            interface IFeatureSetEditionDefault {

                /** FeatureSetEditionDefault edition */
                edition?: (google.protobuf.Edition|null);

                /** FeatureSetEditionDefault overridable_features */
                overridable_features?: (google.protobuf.IFeatureSet|null);

                /** FeatureSetEditionDefault fixed_features */
                fixed_features?: (google.protobuf.IFeatureSet|null);
            }

            /** Represents a FeatureSetEditionDefault. */
            class FeatureSetEditionDefault implements IFeatureSetEditionDefault {

                /**
                 * Constructs a new FeatureSetEditionDefault.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: google.protobuf.FeatureSetDefaults.IFeatureSetEditionDefault);

                /** FeatureSetEditionDefault edition. */
                public edition: google.protobuf.Edition;

                /** FeatureSetEditionDefault overridable_features. */
                public overridable_features?: (google.protobuf.IFeatureSet|null);

                /** FeatureSetEditionDefault fixed_features. */
                public fixed_features?: (google.protobuf.IFeatureSet|null);

                /**
                 * Creates a new FeatureSetEditionDefault instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns FeatureSetEditionDefault instance
                 */
                public static create(properties?: google.protobuf.FeatureSetDefaults.IFeatureSetEditionDefault): google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault;

                /**
                 * Encodes the specified FeatureSetEditionDefault message. Does not implicitly {@link google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault.verify|verify} messages.
                 * @param message FeatureSetEditionDefault message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: google.protobuf.FeatureSetDefaults.IFeatureSetEditionDefault, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified FeatureSetEditionDefault message, length delimited. Does not implicitly {@link google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault.verify|verify} messages.
                 * @param message FeatureSetEditionDefault message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: google.protobuf.FeatureSetDefaults.IFeatureSetEditionDefault, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a FeatureSetEditionDefault message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns FeatureSetEditionDefault
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault;

                /**
                 * Decodes a FeatureSetEditionDefault message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns FeatureSetEditionDefault
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault;

                /**
                 * Verifies a FeatureSetEditionDefault message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a FeatureSetEditionDefault message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns FeatureSetEditionDefault
                 */
                public static fromObject(object: { [k: string]: any }): google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault;

                /**
                 * Creates a plain object from a FeatureSetEditionDefault message. Also converts values to other types if specified.
                 * @param message FeatureSetEditionDefault
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: google.protobuf.FeatureSetDefaults.FeatureSetEditionDefault, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this FeatureSetEditionDefault to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for FeatureSetEditionDefault
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a SourceCodeInfo. */
        interface ISourceCodeInfo {

            /** SourceCodeInfo location */
            location?: (google.protobuf.SourceCodeInfo.ILocation[]|null);
        }

        /** Represents a SourceCodeInfo. */
        class SourceCodeInfo implements ISourceCodeInfo {

            /**
             * Constructs a new SourceCodeInfo.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.ISourceCodeInfo);

            /** SourceCodeInfo location. */
            public location: google.protobuf.SourceCodeInfo.ILocation[];

            /**
             * Creates a new SourceCodeInfo instance using the specified properties.
             * @param [properties] Properties to set
             * @returns SourceCodeInfo instance
             */
            public static create(properties?: google.protobuf.ISourceCodeInfo): google.protobuf.SourceCodeInfo;

            /**
             * Encodes the specified SourceCodeInfo message. Does not implicitly {@link google.protobuf.SourceCodeInfo.verify|verify} messages.
             * @param message SourceCodeInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.ISourceCodeInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified SourceCodeInfo message, length delimited. Does not implicitly {@link google.protobuf.SourceCodeInfo.verify|verify} messages.
             * @param message SourceCodeInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.ISourceCodeInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a SourceCodeInfo message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns SourceCodeInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.SourceCodeInfo;

            /**
             * Decodes a SourceCodeInfo message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns SourceCodeInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.SourceCodeInfo;

            /**
             * Verifies a SourceCodeInfo message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a SourceCodeInfo message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns SourceCodeInfo
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.SourceCodeInfo;

            /**
             * Creates a plain object from a SourceCodeInfo message. Also converts values to other types if specified.
             * @param message SourceCodeInfo
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.SourceCodeInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this SourceCodeInfo to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for SourceCodeInfo
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace SourceCodeInfo {

            /** Properties of a Location. */
            interface ILocation {

                /** Location path */
                path?: (number[]|null);

                /** Location span */
                span?: (number[]|null);

                /** Location leading_comments */
                leading_comments?: (string|null);

                /** Location trailing_comments */
                trailing_comments?: (string|null);

                /** Location leading_detached_comments */
                leading_detached_comments?: (string[]|null);
            }

            /** Represents a Location. */
            class Location implements ILocation {

                /**
                 * Constructs a new Location.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: google.protobuf.SourceCodeInfo.ILocation);

                /** Location path. */
                public path: number[];

                /** Location span. */
                public span: number[];

                /** Location leading_comments. */
                public leading_comments: string;

                /** Location trailing_comments. */
                public trailing_comments: string;

                /** Location leading_detached_comments. */
                public leading_detached_comments: string[];

                /**
                 * Creates a new Location instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Location instance
                 */
                public static create(properties?: google.protobuf.SourceCodeInfo.ILocation): google.protobuf.SourceCodeInfo.Location;

                /**
                 * Encodes the specified Location message. Does not implicitly {@link google.protobuf.SourceCodeInfo.Location.verify|verify} messages.
                 * @param message Location message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: google.protobuf.SourceCodeInfo.ILocation, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Location message, length delimited. Does not implicitly {@link google.protobuf.SourceCodeInfo.Location.verify|verify} messages.
                 * @param message Location message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: google.protobuf.SourceCodeInfo.ILocation, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes a Location message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Location
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.SourceCodeInfo.Location;

                /**
                 * Decodes a Location message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Location
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.SourceCodeInfo.Location;

                /**
                 * Verifies a Location message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates a Location message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Location
                 */
                public static fromObject(object: { [k: string]: any }): google.protobuf.SourceCodeInfo.Location;

                /**
                 * Creates a plain object from a Location message. Also converts values to other types if specified.
                 * @param message Location
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: google.protobuf.SourceCodeInfo.Location, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Location to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Location
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }
        }

        /** Properties of a GeneratedCodeInfo. */
        interface IGeneratedCodeInfo {

            /** GeneratedCodeInfo annotation */
            annotation?: (google.protobuf.GeneratedCodeInfo.IAnnotation[]|null);
        }

        /** Represents a GeneratedCodeInfo. */
        class GeneratedCodeInfo implements IGeneratedCodeInfo {

            /**
             * Constructs a new GeneratedCodeInfo.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IGeneratedCodeInfo);

            /** GeneratedCodeInfo annotation. */
            public annotation: google.protobuf.GeneratedCodeInfo.IAnnotation[];

            /**
             * Creates a new GeneratedCodeInfo instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GeneratedCodeInfo instance
             */
            public static create(properties?: google.protobuf.IGeneratedCodeInfo): google.protobuf.GeneratedCodeInfo;

            /**
             * Encodes the specified GeneratedCodeInfo message. Does not implicitly {@link google.protobuf.GeneratedCodeInfo.verify|verify} messages.
             * @param message GeneratedCodeInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IGeneratedCodeInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GeneratedCodeInfo message, length delimited. Does not implicitly {@link google.protobuf.GeneratedCodeInfo.verify|verify} messages.
             * @param message GeneratedCodeInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IGeneratedCodeInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GeneratedCodeInfo message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GeneratedCodeInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.GeneratedCodeInfo;

            /**
             * Decodes a GeneratedCodeInfo message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GeneratedCodeInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.GeneratedCodeInfo;

            /**
             * Verifies a GeneratedCodeInfo message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GeneratedCodeInfo message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GeneratedCodeInfo
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.GeneratedCodeInfo;

            /**
             * Creates a plain object from a GeneratedCodeInfo message. Also converts values to other types if specified.
             * @param message GeneratedCodeInfo
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.GeneratedCodeInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GeneratedCodeInfo to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GeneratedCodeInfo
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        namespace GeneratedCodeInfo {

            /** Properties of an Annotation. */
            interface IAnnotation {

                /** Annotation path */
                path?: (number[]|null);

                /** Annotation source_file */
                source_file?: (string|null);

                /** Annotation begin */
                begin?: (number|null);

                /** Annotation end */
                end?: (number|null);

                /** Annotation semantic */
                semantic?: (google.protobuf.GeneratedCodeInfo.Annotation.Semantic|null);
            }

            /** Represents an Annotation. */
            class Annotation implements IAnnotation {

                /**
                 * Constructs a new Annotation.
                 * @param [properties] Properties to set
                 */
                constructor(properties?: google.protobuf.GeneratedCodeInfo.IAnnotation);

                /** Annotation path. */
                public path: number[];

                /** Annotation source_file. */
                public source_file: string;

                /** Annotation begin. */
                public begin: number;

                /** Annotation end. */
                public end: number;

                /** Annotation semantic. */
                public semantic: google.protobuf.GeneratedCodeInfo.Annotation.Semantic;

                /**
                 * Creates a new Annotation instance using the specified properties.
                 * @param [properties] Properties to set
                 * @returns Annotation instance
                 */
                public static create(properties?: google.protobuf.GeneratedCodeInfo.IAnnotation): google.protobuf.GeneratedCodeInfo.Annotation;

                /**
                 * Encodes the specified Annotation message. Does not implicitly {@link google.protobuf.GeneratedCodeInfo.Annotation.verify|verify} messages.
                 * @param message Annotation message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encode(message: google.protobuf.GeneratedCodeInfo.IAnnotation, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Encodes the specified Annotation message, length delimited. Does not implicitly {@link google.protobuf.GeneratedCodeInfo.Annotation.verify|verify} messages.
                 * @param message Annotation message or plain object to encode
                 * @param [writer] Writer to encode to
                 * @returns Writer
                 */
                public static encodeDelimited(message: google.protobuf.GeneratedCodeInfo.IAnnotation, writer?: $protobuf.Writer): $protobuf.Writer;

                /**
                 * Decodes an Annotation message from the specified reader or buffer.
                 * @param reader Reader or buffer to decode from
                 * @param [length] Message length if known beforehand
                 * @returns Annotation
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.GeneratedCodeInfo.Annotation;

                /**
                 * Decodes an Annotation message from the specified reader or buffer, length delimited.
                 * @param reader Reader or buffer to decode from
                 * @returns Annotation
                 * @throws {Error} If the payload is not a reader or valid buffer
                 * @throws {$protobuf.util.ProtocolError} If required fields are missing
                 */
                public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.GeneratedCodeInfo.Annotation;

                /**
                 * Verifies an Annotation message.
                 * @param message Plain object to verify
                 * @returns `null` if valid, otherwise the reason why it is not
                 */
                public static verify(message: { [k: string]: any }): (string|null);

                /**
                 * Creates an Annotation message from a plain object. Also converts values to their respective internal types.
                 * @param object Plain object
                 * @returns Annotation
                 */
                public static fromObject(object: { [k: string]: any }): google.protobuf.GeneratedCodeInfo.Annotation;

                /**
                 * Creates a plain object from an Annotation message. Also converts values to other types if specified.
                 * @param message Annotation
                 * @param [options] Conversion options
                 * @returns Plain object
                 */
                public static toObject(message: google.protobuf.GeneratedCodeInfo.Annotation, options?: $protobuf.IConversionOptions): { [k: string]: any };

                /**
                 * Converts this Annotation to JSON.
                 * @returns JSON object
                 */
                public toJSON(): { [k: string]: any };

                /**
                 * Gets the default type url for Annotation
                 * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
                 * @returns The default type url
                 */
                public static getTypeUrl(typeUrlPrefix?: string): string;
            }

            namespace Annotation {

                /** Semantic enum. */
                enum Semantic {
                    NONE = 0,
                    SET = 1,
                    ALIAS = 2
                }
            }
        }

        /** SymbolVisibility enum. */
        enum SymbolVisibility {
            VISIBILITY_UNSET = 0,
            VISIBILITY_LOCAL = 1,
            VISIBILITY_EXPORT = 2
        }

        /** Properties of a Duration. */
        interface IDuration {

            /** Duration seconds */
            seconds?: (number|Long|null);

            /** Duration nanos */
            nanos?: (number|null);
        }

        /** Represents a Duration. */
        class Duration implements IDuration {

            /**
             * Constructs a new Duration.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.IDuration);

            /** Duration seconds. */
            public seconds: (number|Long);

            /** Duration nanos. */
            public nanos: number;

            /**
             * Creates a new Duration instance using the specified properties.
             * @param [properties] Properties to set
             * @returns Duration instance
             */
            public static create(properties?: google.protobuf.IDuration): google.protobuf.Duration;

            /**
             * Encodes the specified Duration message. Does not implicitly {@link google.protobuf.Duration.verify|verify} messages.
             * @param message Duration message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.IDuration, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified Duration message, length delimited. Does not implicitly {@link google.protobuf.Duration.verify|verify} messages.
             * @param message Duration message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.IDuration, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a Duration message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns Duration
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.Duration;

            /**
             * Decodes a Duration message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns Duration
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.Duration;

            /**
             * Verifies a Duration message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a Duration message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns Duration
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.Duration;

            /**
             * Creates a plain object from a Duration message. Also converts values to other types if specified.
             * @param message Duration
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.Duration, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this Duration to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for Duration
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a Timestamp. */
        interface ITimestamp {

            /** Timestamp seconds */
            seconds?: (number|Long|null);

            /** Timestamp nanos */
            nanos?: (number|null);
        }

        /** Represents a Timestamp. */
        class Timestamp implements ITimestamp {

            /**
             * Constructs a new Timestamp.
             * @param [properties] Properties to set
             */
            constructor(properties?: google.protobuf.ITimestamp);

            /** Timestamp seconds. */
            public seconds: (number|Long);

            /** Timestamp nanos. */
            public nanos: number;

            /**
             * Creates a new Timestamp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns Timestamp instance
             */
            public static create(properties?: google.protobuf.ITimestamp): google.protobuf.Timestamp;

            /**
             * Encodes the specified Timestamp message. Does not implicitly {@link google.protobuf.Timestamp.verify|verify} messages.
             * @param message Timestamp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: google.protobuf.ITimestamp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified Timestamp message, length delimited. Does not implicitly {@link google.protobuf.Timestamp.verify|verify} messages.
             * @param message Timestamp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: google.protobuf.ITimestamp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a Timestamp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns Timestamp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): google.protobuf.Timestamp;

            /**
             * Decodes a Timestamp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns Timestamp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): google.protobuf.Timestamp;

            /**
             * Verifies a Timestamp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a Timestamp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns Timestamp
             */
            public static fromObject(object: { [k: string]: any }): google.protobuf.Timestamp;

            /**
             * Creates a plain object from a Timestamp message. Also converts values to other types if specified.
             * @param message Timestamp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: google.protobuf.Timestamp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this Timestamp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for Timestamp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }
    }
}
