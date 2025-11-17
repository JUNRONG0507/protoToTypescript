/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
import * as $protobuf from "protobufjs/minimal";

// Common aliases
const $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
const $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

export const errors = $root.errors = (() => {

    /**
     * Namespace errors.
     * @exports errors
     * @namespace
     */
    const errors = {};

    errors.v1 = (function() {

        /**
         * Namespace v1.
         * @memberof errors
         * @namespace
         */
        const v1 = {};

        /**
         * ErrorCode enum.
         * @name errors.v1.ErrorCode
         * @enum {number}
         * @property {number} SUCCESS=0 SUCCESS value
         * @property {number} INTERNAL_ERROR=10000 INTERNAL_ERROR value
         * @property {number} DATABASE_ERROR=10001 DATABASE_ERROR value
         * @property {number} CACHE_ERROR=10002 CACHE_ERROR value
         * @property {number} CONFIG_ERROR=10003 CONFIG_ERROR value
         * @property {number} SERVICE_UNAVAILABLE=10004 SERVICE_UNAVAILABLE value
         * @property {number} SERVICE_TIMEOUT=10005 SERVICE_TIMEOUT value
         * @property {number} INVALID_MESSAGE=20000 INVALID_MESSAGE value
         * @property {number} INVALID_PARAMS=20001 INVALID_PARAMS value
         * @property {number} NO_PERMISSION=20002 NO_PERMISSION value
         * @property {number} RATE_LIMIT_EXCEEDED=20003 RATE_LIMIT_EXCEEDED value
         * @property {number} VERIFY_EXPIRE=20004 VERIFY_EXPIRE value
         * @property {number} VERIFY_NOT_EQU=20005 VERIFY_NOT_EQU value
         * @property {number} CHECKSUM_NOT_EQ=20006 CHECKSUM_NOT_EQ value
         * @property {number} SAVE_FAILED=20007 SAVE_FAILED value
         * @property {number} INSERT_FAILED=20008 INSERT_FAILED value
         * @property {number} UPDATE_FAILED=20009 UPDATE_FAILED value
         * @property {number} DELETE_FAILED=20010 DELETE_FAILED value
         * @property {number} UNKNOWN_DEVICE=20011 UNKNOWN_DEVICE value
         * @property {number} EXECUTE_FAILED=20012 EXECUTE_FAILED value
         * @property {number} AUTH_DEVICE_FAILED=30000 AUTH_DEVICE_FAILED value
         * @property {number} USER_NOT_EXIST=30001 USER_NOT_EXIST value
         * @property {number} USER_EXIST=30002 USER_EXIST value
         * @property {number} BIND_FAILED=30003 BIND_FAILED value
         * @property {number} BIND_ALREADY=30004 BIND_ALREADY value
         * @property {number} BIND_UNKNOWN=30005 BIND_UNKNOWN value
         * @property {number} UNBIND_NO_OTHER=30006 UNBIND_NO_OTHER value
         * @property {number} UNBIND_FAILD=30007 UNBIND_FAILD value
         * @property {number} LOGIN_FAILED=30008 LOGIN_FAILED value
         * @property {number} AUTH_THIRD_FAILED=30009 AUTH_THIRD_FAILED value
         * @property {number} GEN_TOKEN_FAILED=30010 GEN_TOKEN_FAILED value
         * @property {number} TOKEN_EXPIRE=30011 TOKEN_EXPIRE value
         * @property {number} TOKEN_INVALID=30012 TOKEN_INVALID value
         * @property {number} USER_UPPER_LIMIT=30013 USER_UPPER_LIMIT value
         * @property {number} GENERATE_SIGN_FAILED=30014 GENERATE_SIGN_FAILED value
         * @property {number} APP_BUY_ALREADY=30015 APP_BUY_ALREADY value
         * @property {number} TRIAL_ALREADY=30016 TRIAL_ALREADY value
         * @property {number} PAY_TIMES_LIMIT=30017 PAY_TIMES_LIMIT value
         * @property {number} MORE_GOLD_REQUIRE=30018 MORE_GOLD_REQUIRE value
         * @property {number} NO_PRODUCT_INFO=40000 NO_PRODUCT_INFO value
         * @property {number} PRODUCT_INVALID=40001 PRODUCT_INVALID value
         * @property {number} CREATE_ORDER_FAILED=40002 CREATE_ORDER_FAILED value
         * @property {number} ORDER_NOT_EXIST=40003 ORDER_NOT_EXIST value
         * @property {number} CREATE_3RD_ORDER_FAILED=40004 CREATE_3RD_ORDER_FAILED value
         */
        v1.ErrorCode = (function() {
            const valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "SUCCESS"] = 0;
            values[valuesById[10000] = "INTERNAL_ERROR"] = 10000;
            values[valuesById[10001] = "DATABASE_ERROR"] = 10001;
            values[valuesById[10002] = "CACHE_ERROR"] = 10002;
            values[valuesById[10003] = "CONFIG_ERROR"] = 10003;
            values[valuesById[10004] = "SERVICE_UNAVAILABLE"] = 10004;
            values[valuesById[10005] = "SERVICE_TIMEOUT"] = 10005;
            values[valuesById[20000] = "INVALID_MESSAGE"] = 20000;
            values[valuesById[20001] = "INVALID_PARAMS"] = 20001;
            values[valuesById[20002] = "NO_PERMISSION"] = 20002;
            values[valuesById[20003] = "RATE_LIMIT_EXCEEDED"] = 20003;
            values[valuesById[20004] = "VERIFY_EXPIRE"] = 20004;
            values[valuesById[20005] = "VERIFY_NOT_EQU"] = 20005;
            values[valuesById[20006] = "CHECKSUM_NOT_EQ"] = 20006;
            values[valuesById[20007] = "SAVE_FAILED"] = 20007;
            values[valuesById[20008] = "INSERT_FAILED"] = 20008;
            values[valuesById[20009] = "UPDATE_FAILED"] = 20009;
            values[valuesById[20010] = "DELETE_FAILED"] = 20010;
            values[valuesById[20011] = "UNKNOWN_DEVICE"] = 20011;
            values[valuesById[20012] = "EXECUTE_FAILED"] = 20012;
            values[valuesById[30000] = "AUTH_DEVICE_FAILED"] = 30000;
            values[valuesById[30001] = "USER_NOT_EXIST"] = 30001;
            values[valuesById[30002] = "USER_EXIST"] = 30002;
            values[valuesById[30003] = "BIND_FAILED"] = 30003;
            values[valuesById[30004] = "BIND_ALREADY"] = 30004;
            values[valuesById[30005] = "BIND_UNKNOWN"] = 30005;
            values[valuesById[30006] = "UNBIND_NO_OTHER"] = 30006;
            values[valuesById[30007] = "UNBIND_FAILD"] = 30007;
            values[valuesById[30008] = "LOGIN_FAILED"] = 30008;
            values[valuesById[30009] = "AUTH_THIRD_FAILED"] = 30009;
            values[valuesById[30010] = "GEN_TOKEN_FAILED"] = 30010;
            values[valuesById[30011] = "TOKEN_EXPIRE"] = 30011;
            values[valuesById[30012] = "TOKEN_INVALID"] = 30012;
            values[valuesById[30013] = "USER_UPPER_LIMIT"] = 30013;
            values[valuesById[30014] = "GENERATE_SIGN_FAILED"] = 30014;
            values[valuesById[30015] = "APP_BUY_ALREADY"] = 30015;
            values[valuesById[30016] = "TRIAL_ALREADY"] = 30016;
            values[valuesById[30017] = "PAY_TIMES_LIMIT"] = 30017;
            values[valuesById[30018] = "MORE_GOLD_REQUIRE"] = 30018;
            values[valuesById[40000] = "NO_PRODUCT_INFO"] = 40000;
            values[valuesById[40001] = "PRODUCT_INVALID"] = 40001;
            values[valuesById[40002] = "CREATE_ORDER_FAILED"] = 40002;
            values[valuesById[40003] = "ORDER_NOT_EXIST"] = 40003;
            values[valuesById[40004] = "CREATE_3RD_ORDER_FAILED"] = 40004;
            return values;
        })();

        return v1;
    })();

    return errors;
})();

export { $root as default };
