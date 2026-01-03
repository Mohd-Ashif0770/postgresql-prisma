// import {config as conf} from 'dotenv'
// conf();
import dotenv from 'dotenv';
dotenv.config();


const _config={
    port:process.env.PORT,
    mongoDbUri:process.env.MONGODB_URL,
    jwt_secret:process.env.JWT_SECRET
}

export const config = Object.freeze(_config); //This makes the config immutable.