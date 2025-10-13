import { NextFunction, Request, Response } from "express";

import { MainframeControllerInterface } from "@interfaces/mainframe.interface";
import { MainframeService } from "@services/mainframe.service";
import { PowerShellError } from "@/utils/errors/powershell.error";

export class MainframeController implements MainframeControllerInterface {
  private _mainframeService: MainframeService;

  constructor(mainframeService: MainframeService) {
    this._mainframeService = mainframeService;

    this.getDataset = this.getDataset.bind(this);
    this.getMember = this.getMember.bind(this);
  }

  async getMember(req: Request, res: Response, next: NextFunction): Promise<void> {
    const { library, member, outputPath } = req.body;

    try {
      const result = await this._mainframeService.getMember(library, member, outputPath);

      res.json(result);
    } catch (error: any) {
      if (error instanceof PowerShellError) {
        next();
      }

      throw new Error('Internal Server Error - Error fetching member');
    }
  }

  async getDataset(req: Request, res: Response, next: NextFunction): Promise<void> {
    const { datasetName, outputPath } = req.body;

    try {
      const result = await this._mainframeService.getDataset(datasetName, outputPath);

      res.json(result);
    } catch (error) {
      if (error instanceof PowerShellError) {
        next();
      }

      throw new Error('Internal Server Error - Error fetching dataset');
    }
  }
}