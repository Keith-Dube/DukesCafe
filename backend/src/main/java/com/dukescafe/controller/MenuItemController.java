package com.dukescafe.controller;

import com.dukescafe.model.MenuItem;
import com.dukescafe.service.MenuItemService;
import lombok.RequiredArgsConstructor;

import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/menu-items")
public class MenuItemController {

    private final MenuItemService menuItemService;

    @GetMapping
    public List<MenuItem> getAll() {
        return menuItemService.getAllMenuItems();
    }

    @GetMapping("/{id}")
    public MenuItem getById(@PathVariable @NonNull Long id) {
        return menuItemService.getMenuItemById(id);
    }
}