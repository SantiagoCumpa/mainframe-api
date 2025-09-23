type ServerConfig = {
  API_HOST: string;
  API_PORT: number;
};

export const getConfig = (): ServerConfig => {
  return {
    API_HOST: process.env.API_HOST || 'localhost',
    API_PORT: Number(process.env.API_PORT) || 3000,
  };
};

type CredentialConfig = {
  USER: string;
  PASSWORD: string;
  MAINFRAME_HOST: string;
};

export const getCredentials = (): CredentialConfig => {
  return {
    USER: process.env.USER || '',
    PASSWORD: process.env.PASSWORD || '',
    MAINFRAME_HOST: process.env.MAINFRAME_HOST || '',
  };
};
