import * as dotenv from "dotenv";
dotenv.config();
const env:any = process.env;

export const ENVIRONMENT =  {
    PORT: +env.PORT || 3322,
    MONGO_URL: env?.DB_URL,
    APP_ENV: env?.APP_ENV,
    APP_REGION: env?.APP_REGION
}

export const environmentUpdate = (envConfig:any) => {
    ENVIRONMENT.PORT = envConfig?.port,
    ENVIRONMENT.MONGO_URL = envConfig?.MONGO_URL,
    ENVIRONMENT.APP_ENV = envConfig?.APP_ENV,
    ENVIRONMENT.APP_REGION = envConfig?.APP_REGION
}