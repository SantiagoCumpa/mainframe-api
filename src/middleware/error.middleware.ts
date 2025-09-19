import { NextFunction, Request, Response } from 'express';

import { PowerShellError } from '@errors/powershell.error';

export function errorMiddleware(
  err: Error | PowerShellError,
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.error(err);

  if (err instanceof PowerShellError) {
    const resError = {
      success: err._success,
      message: err.message,
      type: err._type,
      exitCode: err._exitCode,
    };

    return res.status(err._httpStatus).json(resError);
  }

  res.status(500).json({ error: 'Internal Server Error' });
}
