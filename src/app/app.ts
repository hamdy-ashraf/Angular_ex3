import { Component, computed, signal } from '@angular/core';

type Product = {
    id: number,
    name: string,
    price: number,
    quantity: number,
    img: string,
}

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {

    products = signal<Product[]>([
        {id: 1, name: "Smart Watch", price: 400, quantity: 0, img: "smartwatch.jpeg"},
        {id: 2, name: "Head Phone", price: 700, quantity: 0, img: "headphone.jpeg"},
        {id: 3, name: "Camera", price: 1500, quantity: 0, img: "camera.jpeg"},
        {id: 4, name: "Laptop", price: 20000, quantity: 0, img: "laptop.jpeg"},
    ]);

    totalItems = computed(() => {
        return this.products().reduce((total, item) => {
            return total + item.quantity;
        }, 0)
    })

    totalPrice = computed(() => {
        return this.products().reduce((total, productPrice) => {
            return total + (productPrice.price * productPrice.quantity);
        }, 0)
    })

    addProducts(productId: number){
        this.products.update((val) => {
            return val.map((product) => {
                if(product.id == productId){
                    product.quantity ++;
                    return product;
                } else {
                    return product;
                }
            });
        })
    }

     removeProducts(productId: number){
        this.products.update((val) => {
            return val.map((product) => {
                if(product.id == productId){
                    product.quantity --;
                    return product;
                } else {
                    return product;
                }
            });
        })
    }
}
