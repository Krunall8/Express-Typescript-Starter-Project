import dotenv from "dotenv";

type serverConfigg = {
    PORT : number
}

function loadEnv(){
    console.log("Environment Valiables are loaded");
    dotenv.config();
}

loadEnv();

export const serverconfig : serverConfigg = {
    PORT:Number(process.env.PORT) || 3001
}