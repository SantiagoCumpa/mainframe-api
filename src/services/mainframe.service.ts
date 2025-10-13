import path from 'path';
import { fileURLToPath } from 'url';

import { MainframeServiceInterface } from "@interfaces/mainframe.interface";

import { PowerShellRunner } from "@utils/powershell.runner";
import { PowerShellResult } from '@typo/powershell.type';

import { getCredentials } from "@config/env";
import { PowerShellError } from '@/utils/errors/powershell.error';
const { USER, PASSWORD, MAINFRAME_HOST } = getCredentials();

export class MainframeService implements MainframeServiceInterface {

  private _dirname: string;

  constructor() {
    this._dirname = path.dirname(fileURLToPath(import.meta.url));
  }

  async getDataset(datasetName: string, outputPath: string): Promise<PowerShellResult> {
    try {
      const scriptPath = path.join(this._dirname, '..', 'scripts', 'get.dataset.ps1');

      const args = [
        '-u', USER,
        '-p', PASSWORD,
        '-h', MAINFRAME_HOST,
        '-d', datasetName,
        '-o', outputPath
      ];


      const runner = new PowerShellRunner();
      const result: PowerShellResult = await runner.runScript(scriptPath, args);

      return result;
    } catch (error) {
      throw error;
    }
  }

  async getMember(library: string, member: string, outputPath: string): Promise<PowerShellResult> {
    try {
      const scriptPath = path.join(this._dirname, '..', 'scripts', 'get.member.ps1');
      const args = [
        '-u', USER,
        '-p', PASSWORD,
        '-h', MAINFRAME_HOST,
        '-l', library,
        '-m', member,
        '-o', outputPath
      ];

      const runner = new PowerShellRunner();
      const result: PowerShellResult = await runner.runScript(scriptPath, args);

      return result;
    } catch (error) {
      throw error;
    }
  }
}
