import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {
    getHello(): string {
        return "Myeow";
    }

    introduce(): string {
        return "My name is Tom";
    }
}
