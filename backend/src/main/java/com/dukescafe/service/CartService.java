package com.dukescafe.service;

import com.dukescafe.dto.*;
import com.dukescafe.model.*;
import com.dukescafe.repository.*;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.stream.Collectors;

@Service
@Transactional
public class CartService {
    
    @Autowired
    private CartRepository cartRepository;
    
    @Autowired
    private CartItemRepository cartItemRepository;
    
    @Autowired
    private MenuItemRepository menuItemRepository;
    
    private static final DateTimeFormatter formatter = DateTimeFormatter.ISO_LOCAL_DATE_TIME;
    
    public Cart getOrCreateCart(String sessionId, Long userId) {
        if (userId != null) {
            return cartRepository.findByUserId(userId)
                .orElseGet(() -> {
                    Cart newCart = new Cart(userId);
                    return cartRepository.save(newCart);
                });
        }
        
        if (sessionId != null) {
            return cartRepository.findBySessionId(sessionId)
                .orElseGet(() -> {
                    Cart newCart = new Cart(sessionId);
                    return cartRepository.save(newCart);
                });
        }
        
        throw new IllegalArgumentException("Either sessionId or userId must be provided");
    }
    
    public CartDTO getCart(String sessionId, Long userId) {
        Cart cart = getOrCreateCart(sessionId, userId);
        return convertToDTO(cart);
    }
    
    public CartDTO addToCart(String sessionId, Long userId, AddToCartRequest request) {
        Cart cart = getOrCreateCart(sessionId, userId);
        MenuItem menuItem = menuItemRepository.findById(request.getMenuItemId())
            .orElseThrow(() -> new EntityNotFoundException("Menu item not found"));
        
        CartItem existingItem = cartItemRepository
            .findByCartIdAndMenuItemId(cart.getId(), menuItem.getId())
            .orElse(null);
        
        if (existingItem != null) {
            existingItem.setQuantity(existingItem.getQuantity() + request.getQuantity());
            cartItemRepository.save(existingItem);
        } else {
            CartItem newItem = new CartItem(menuItem, request.getQuantity());
            cart.addItem(newItem);
            cartItemRepository.save(newItem);
        }
        
        cart.setUpdatedAt(LocalDateTime.now());
        cartRepository.save(cart);
        
        return convertToDTO(cart);
    }
    
    public CartDTO updateCartItem(String sessionId, Long userId, Long itemId, UpdateCartItemRequest request) {
        Cart cart = getOrCreateCart(sessionId, userId);
        CartItem cartItem = cartItemRepository.findById(itemId)
            .orElseThrow(() -> new EntityNotFoundException("Cart item not found"));
        
        if (!cartItem.getCart().getId().equals(cart.getId())) {
            throw new IllegalArgumentException("Item does not belong to this cart");
        }
        
        if (request.getQuantity() <= 0) {
            cart.removeItem(cartItem);
            cartItemRepository.delete(cartItem);
        } else {
            cartItem.setQuantity(request.getQuantity());
            cartItemRepository.save(cartItem);
        }
        
        cart.setUpdatedAt(LocalDateTime.now());
        cartRepository.save(cart);
        
        return convertToDTO(cart);
    }
    
    public CartDTO removeFromCart(String sessionId, Long userId, Long itemId) {
        Cart cart = getOrCreateCart(sessionId, userId);
        CartItem cartItem = cartItemRepository.findById(itemId)
            .orElseThrow(() -> new EntityNotFoundException("Cart item not found"));
        
        if (!cartItem.getCart().getId().equals(cart.getId())) {
            throw new IllegalArgumentException("Item does not belong to this cart");
        }
        
        cart.removeItem(cartItem);
        cartItemRepository.delete(cartItem);
        
        cart.setUpdatedAt(LocalDateTime.now());
        cartRepository.save(cart);
        
        return convertToDTO(cart);
    }
    
    public void clearCart(String sessionId, Long userId) {
        Cart cart = getOrCreateCart(sessionId, userId);
        cartItemRepository.deleteByCartId(cart.getId());
        cart.getItems().clear();
        cart.setUpdatedAt(LocalDateTime.now());
        cartRepository.save(cart);
    }
    
    public int getCartItemCount(String sessionId, Long userId) {
        Cart cart = getOrCreateCart(sessionId, userId);
        return cartItemRepository.countByCartId(cart.getId());
    }
    
    private CartDTO convertToDTO(Cart cart) {
        CartDTO dto = new CartDTO();
        dto.setId(cart.getId());
        dto.setSessionId(cart.getSessionId());
        dto.setUserId(cart.getUserId());
        dto.setTotalPrice(cart.getTotalPrice());
        dto.setTotalItems(cart.getTotalItems());
        dto.setCreatedAt(cart.getCreatedAt().format(formatter));
        dto.setUpdatedAt(cart.getUpdatedAt().format(formatter));
        
        dto.setItems(cart.getItems().stream()
            .map(this::convertToItemDTO)
            .collect(Collectors.toList()));
        
        return dto;
    }
    
    private CartItemDTO convertToItemDTO(CartItem item) {
        CartItemDTO dto = new CartItemDTO();
        dto.setId(item.getId());
        dto.setMenuItemId(item.getMenuItem().getId());
        dto.setMenuItemName(item.getMenuItem().getName());
        dto.setMenuItemDescription(item.getMenuItem().getDescription());
        dto.setMenuItemPrice(item.getMenuItem().getPrice());
        dto.setMenuItemImageUrl(item.getMenuItem().getImageUrl());
        dto.setQuantity(item.getQuantity());
        dto.setPriceAtTime(item.getPriceAtTime());
        dto.setSubtotal(item.getSubtotal());
        return dto;
    }
}