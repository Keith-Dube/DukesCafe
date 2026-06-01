package com.dukescafe.service;

import org.springframework.stereotype.Service;

import com.dukescafe.model.*
;

import jakarta.servlet.http.HttpSession;


@Service
public class CartService {

    private static final String CART_KEY = "CART";

    public Cart getCart(HttpSession session) {
        Cart cart = (Cart) session.getAttribute(CART_KEY);

        if (cart == null) {
            cart = new Cart();
            session.setAttribute(CART_KEY, cart);
        }

        return cart;
    }

    public Cart addItem(HttpSession session, CartItem item) {
        Cart cart = getCart(session);

        cart.getItems().stream()
            .filter(i -> i.getId().equals(item.getId()))
            .findFirst()
            .ifPresentOrElse(
                existing -> existing.setQuantity(existing.getQuantity() + 1),
                () -> {
                    item.setQuantity(1);
                    cart.getItems().add(item);
                }
            );

        return cart;
    }

    public Cart increase(HttpSession session, Long id) {
        Cart cart = getCart(session);

        cart.getItems().forEach(i -> {
            if (i.getId().equals(id)) {
                i.setQuantity(i.getQuantity() + 1);
            }
        });

        return cart;
    }

    public Cart decrease(HttpSession session, Long id) {
        Cart cart = getCart(session);

        cart.getItems().removeIf(i -> {
            if (i.getId().equals(id)) {
                int newQty = i.getQuantity() - 1;
                if (newQty <= 0) return true;
                i.setQuantity(newQty);
            }
            return false;
        });

        return cart;
    }

    public Cart remove(HttpSession session, Long id) {
        Cart cart = getCart(session);
        cart.getItems().removeIf(i -> i.getId().equals(id));
        return cart;
    }
}