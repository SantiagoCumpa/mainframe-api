import { execFile } from 'child_process';

import { PowerShellError } from '@errors/powershell.error';
import { PowerShellResult } from '@typo/powershell.type';

export class PowerShellRunner {

  constructor() { }

  async runScript(scriptPath: string, args: string[]): Promise<PowerShellResult> {
    return new Promise((resolve, reject) => {
      execFile(
        'powershell',
        ['-ExecutionPolicy', 'Bypass', '-File', scriptPath, ...args],
        (error, stdout, stderr) => {
          const result: PowerShellResult = JSON.parse(stdout);

          console.log(scriptPath, args);

          console.log(result, error, stderr);

          if (error) {

            const err = new PowerShellError(
              result.success,
              result.message,
              result.type,
              Number(error.code)
            );

            reject(err);
          }

          const response: PowerShellResult = {
            success: result.success,
            type: result.type,
            message: result.message,
            exitCode: result.exitCode
          };

          resolve(response);
        });
    });
  }
}