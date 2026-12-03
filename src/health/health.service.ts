import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
    getHealth(){
        return {
            status: "OK",
            message: "Nest js api is running",
            now: new Date().toISOString(),
        }
    }
}
