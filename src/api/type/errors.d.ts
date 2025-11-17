import * as $protobuf from "protobufjs";
import Long from "long";
/** Namespace errors. */
export namespace Errors {

    /** Namespace v1. */
    namespace v1 {

        /** ErrorCode enum. */
        enum ErrorCode {
            SUCCESS = 0,
            INTERNAL_ERROR = 10000,
            DATABASE_ERROR = 10001,
            CACHE_ERROR = 10002,
            CONFIG_ERROR = 10003,
            SERVICE_UNAVAILABLE = 10004,
            SERVICE_TIMEOUT = 10005,
            INVALID_MESSAGE = 20000,
            INVALID_PARAMS = 20001,
            NO_PERMISSION = 20002,
            RATE_LIMIT_EXCEEDED = 20003,
            VERIFY_EXPIRE = 20004,
            VERIFY_NOT_EQU = 20005,
            CHECKSUM_NOT_EQ = 20006,
            SAVE_FAILED = 20007,
            INSERT_FAILED = 20008,
            UPDATE_FAILED = 20009,
            DELETE_FAILED = 20010,
            UNKNOWN_DEVICE = 20011,
            EXECUTE_FAILED = 20012,
            AUTH_DEVICE_FAILED = 30000,
            USER_NOT_EXIST = 30001,
            USER_EXIST = 30002,
            BIND_FAILED = 30003,
            BIND_ALREADY = 30004,
            BIND_UNKNOWN = 30005,
            UNBIND_NO_OTHER = 30006,
            UNBIND_FAILD = 30007,
            LOGIN_FAILED = 30008,
            AUTH_THIRD_FAILED = 30009,
            GEN_TOKEN_FAILED = 30010,
            TOKEN_EXPIRE = 30011,
            TOKEN_INVALID = 30012,
            USER_UPPER_LIMIT = 30013,
            GENERATE_SIGN_FAILED = 30014,
            APP_BUY_ALREADY = 30015,
            TRIAL_ALREADY = 30016,
            PAY_TIMES_LIMIT = 30017,
            MORE_GOLD_REQUIRE = 30018,
            NO_PRODUCT_INFO = 40000,
            PRODUCT_INVALID = 40001,
            CREATE_ORDER_FAILED = 40002,
            ORDER_NOT_EXIST = 40003,
            CREATE_3RD_ORDER_FAILED = 40004
        }
    }
}
