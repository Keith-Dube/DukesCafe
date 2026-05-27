package com.dukescafe.service;

import com.dukescafe.model.MenuItem;
import com.dukescafe.repository.MenuItemRepository; 
import lombok.RequiredArgsConstructor;

import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

import static org.springframework.http.HttpStatus.NOT_FOUND;

@Service
@RequiredArgsConstructor
public class MenuItemService {

    private final MenuItemRepository menuItemRepository;

    // GET all menu items
    public List<MenuItem> getAllMenuItems() {
        return menuItemRepository.findAll();
    }

    // GET single item
    public MenuItem getMenuItemById(@NonNull Long id) {
        return menuItemRepository.findById(id).orElseThrow(() -> new ResponseStatusException(NOT_FOUND, "Menu item not found: " + id));
    }

    // CREATE item
    public MenuItem createMenuItem(MenuItem item) {
        return menuItemRepository.save(item);
    }

    // DELETE item
    public void deleteMenuItem(Long id) {
        if (!menuItemRepository.existsById(id)) {
            throw new ResponseStatusException(NOT_FOUND, "Cannot delete. Item not found: " + id);
        }
        menuItemRepository.deleteById(id);
    }
}