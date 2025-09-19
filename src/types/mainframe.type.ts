
export type MainframeResponse = {
  success: boolean;
  message: string;
  type: string;
  exitCode: number;
};

export type DatasetRequest = {
  datasetName: string;
  outputPath: string;
};

export type MemberRequest = {
  library: string;
  member: string;
  outputPath: string;
};
