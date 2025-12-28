import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller('products')
export class ProductsController {
    @MessagePattern({ cmd: 'get_product'})
    getProduct(data: any) {
        console.log('request received in product microservice');
        return {
        id: data.id,
        name: 'Laptop',
        price: '78970',
        };
    }
}
