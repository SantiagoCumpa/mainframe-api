
const POWERSHELL_ERROR_PROPS: Record<string, { message: string; httpStatus: number }> = {
  "0": {
    "message": "SUCCESS",
    "httpStatus": 200
  },
  "1": {
    "message": "'PROTOCOL_ERROR'",
    "httpStatus": 400
  },
  "3": {
    "message": "URL_ERROR",
    "httpStatus": 400
  },
  "5": {
    "message": "PROXY_RESOLVE_ERROR",
    "httpStatus": 502
  },
  "6": {
    "message": "RESOLVE_ERROR",
    "httpStatus": 502
  },
  "7": {
    "message": "CONNECTION_ERROR",
    "httpStatus": 503
  },
  "9": {
    "message": "ACCESS_DENIED",
    "httpStatus": 403
  },
  "28": {
    "message": "TIMEOUT_ERROR",
    "httpStatus": 504
  },
  "67": {
    "message": "AUTHENTICATION_ERROR",
    "httpStatus": 401
  },
  "78": {
    "message": "FILE_NOT_FOUND",
    "httpStatus": 404
  }
};

export class PowerShellError extends Error {
  _success: boolean;
  _type: string;
  _exitCode: number;
  _httpStatus: number;

  constructor(success: boolean, type: string, message: string, exitCode: number) {
    super(message);
    this._success = success;
    this._httpStatus = POWERSHELL_ERROR_PROPS[exitCode.toString()]?.httpStatus || 500;
    this._type = type;
    this._exitCode = exitCode;
    Error.captureStackTrace(this)
  };
}
