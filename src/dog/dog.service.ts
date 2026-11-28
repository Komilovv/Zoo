import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
    getHello(): string {
        return "Wow";
    }

    introduce(): string {
        return "My name is Recks";
    }

    modifyDetails(): string {
        return "Successfully modified!"
    }
}
