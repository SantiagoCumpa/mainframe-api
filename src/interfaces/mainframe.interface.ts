import { NextFunction, Request, Response } from 'express';

import { PowerShellResult } from '@typo/powershell.type';

export interface MainframeServiceInterface {
  getDataset(datasetName: string, outputPath: string): Promise<PowerShellResult>;
  getMember(library: string, member: string, outputPath: string): Promise<PowerShellResult>;
}

export interface MainframeControllerInterface {
  getDataset(req: Request, res: Response, next: NextFunction): Promise<void>;
  getMember(req: Request, res: Response, next: NextFunction): Promise<void>;
}
