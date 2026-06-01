package com.dukescafe.controller;

import com.dukescafe.service.*;

import com.dukescafe.model.Cart;
import com.dukescafe.model.CartItem;
import jakarta.servlet.http.HttpSession;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping
    public Cart getCart(HttpSession session) {
        return cartService.getCart(session);
    }

    @PostMapping("/add")
    public Cart add(@RequestBody CartItem item, HttpSession session) {
        return cartService.addItem(session, item);
    }

    @PostMapping("/increase/{id}")
    public Cart increase(@PathVariable Long id, HttpSession session) {
        return cartService.increase(session, id);
    }

    @PostMapping("/decrease/{id}")
    public Cart decrease(@PathVariable Long id, HttpSession session) {
        return cartService.decrease(session, id);
    }

    @DeleteMapping("/remove/{id}")
    public Cart remove(@PathVariable Long id, HttpSession session) {
        return cartService.remove(session, id);
    }
}