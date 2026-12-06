package com.example.backend.controller;

import java.net.URI;
import java.util.List;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.dto.ItemRequest;
import com.example.backend.dto.ItemResponse;
import com.example.backend.service.ItemService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/items")
public class ItemController {

    private final ItemService service;

    public ItemController(ItemService service) {
        this.service = service;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ItemResponse> create(@Valid @ModelAttribute ItemRequest request) {
        ItemResponse created = service.create(request);
        return ResponseEntity.created(URI.create("/api/items/" + created.id())).body(created);
    }

    @GetMapping
    public List<ItemResponse> all(@RequestParam(defaultValue = "false") boolean includeResolved) {
        return service.list(null, null, null, includeResolved);
    }

    /** Declared before /{id} routes by Spring's more specific matching. */
    @GetMapping("/search")
    public List<ItemResponse> search(@RequestParam(defaultValue = "") String keyword,
                                     @RequestParam(required = false) String type,
                                     @RequestParam(required = false) String category,
                                     @RequestParam(defaultValue = "false") boolean includeResolved) {
        return service.list(type, keyword, category, includeResolved);
    }

    @GetMapping("/type/{type}")
    public List<ItemResponse> byType(@PathVariable String type,
                                     @RequestParam(required = false) String keyword,
                                     @RequestParam(required = false) String category,
                                     @RequestParam(defaultValue = "false") boolean includeResolved) {
        return service.list(type, keyword, category, includeResolved);
    }

    @GetMapping("/category/{category}")
    public List<ItemResponse> byCategory(@PathVariable String category,
                                         @RequestParam(required = false) String type,
                                         @RequestParam(defaultValue = "false") boolean includeResolved) {
        return service.list(type, null, category, includeResolved);
    }

    @GetMapping("/{id}")
    public ItemResponse one(@PathVariable String id) {
        return service.get(id);
    }

    @PatchMapping("/{id}/resolve")
    public ItemResponse resolve(@PathVariable String id) {
        return service.resolve(id);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
