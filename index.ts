import { initApp } from './src/app';
import { getConfig } from './src/utils/config/env';

const { API_HOST, API_PORT } = getConfig();

initApp(API_HOST, API_PORT);
