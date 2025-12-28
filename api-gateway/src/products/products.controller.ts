import { Controller, Get, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { MICROSERVICES_CLIENTS } from 'src/constant';

@Controller('products')
export class ProductsController {
    constructor(@Inject(MICROSERVICES_CLIENTS.PRODUCTS_SERVICE) private productService: ClientProxy){}
    
    @Get()
    getProduct(){
        return this.productService.send({cmd: 'get_product'}, {id: 1});
    }
}
