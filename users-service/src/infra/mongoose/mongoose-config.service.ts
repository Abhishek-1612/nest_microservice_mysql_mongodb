
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { MongooseModuleOptions, MongooseOptionsFactory } from "@nestjs/mongoose";

@Injectable()
export class MongooseConfigService implements MongooseOptionsFactory {
    constructor(private config: ConfigService){}

    createMongooseOptions(): MongooseModuleOptions | Promise<MongooseModuleOptions> {
        const dbName = process.env.DB_NAME;
        const dbHost = process.env.DB_HOST;
        const dbPort = process.env.DB_PORT;
        const nodeEnv = process.env.NODE_ENV;
    

        if(nodeEnv == "local"){
            console.log(nodeEnv);
        }

        const uri = `mongodb://${dbHost}:${dbPort}/${dbName}`;

        return {
            uri,
        }
    }
}
