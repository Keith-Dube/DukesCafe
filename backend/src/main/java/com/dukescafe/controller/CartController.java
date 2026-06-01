package com.dukescafe.controller;

import com.dukescafe.dto.*;
import com.dukescafe.service.CartService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "http://localhost:5173")
public class CartController {
    
    @Autowired
    private CartService cartService;
    
    @GetMapping
    public ResponseEntity<CartDTO> getCart(
            @RequestParam(required = false) String sessionId,
            @RequestParam(required = false) Long userId) {
        return ResponseEntity.ok(cartService.getCart(sessionId, userId));
    }
    
    @PostMapping("/items")
    public ResponseEntity<CartDTO> addToCart(
            @RequestParam(required = false) String sessionId,
            @RequestParam(required = false) Long userId,
            @Valid @RequestBody AddToCartRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(cartService.addToCart(sessionId, userId, request));
    }
    
    @PutMapping("/items/{itemId}")
    public ResponseEntity<CartDTO> updateCartItem(
            @RequestParam(required = false) String sessionId,
            @RequestParam(required = false) Long userId,
            @PathVariable Long itemId,
            @Valid @RequestBody UpdateCartItemRequest request) {
        return ResponseEntity.ok(cartService.updateCartItem(sessionId, userId, itemId, request));
    }
    
    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<CartDTO> removeFromCart(
            @RequestParam(required = false) String sessionId,
            @RequestParam(required = false) Long userId,
            @PathVariable Long itemId) {
        return ResponseEntity.ok(cartService.removeFromCart(sessionId, userId, itemId));
    }
    
    @DeleteMapping("/clear")
    public ResponseEntity<Void> clearCart(
            @RequestParam(required = false) String sessionId,
            @RequestParam(required = false) Long userId) {
        cartService.clearCart(sessionId, userId);
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/count")
    public ResponseEntity<Integer> getCartItemCount(
            @RequestParam(required = false) String sessionId,
            @RequestParam(required = false) Long userId) {
        return ResponseEntity.ok(cartService.getCartItemCount(sessionId, userId));
    }
}