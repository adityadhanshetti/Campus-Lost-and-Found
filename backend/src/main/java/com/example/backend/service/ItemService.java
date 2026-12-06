package com.example.backend.service;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;

import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Service;

import com.example.backend.dto.ItemRequest;
import com.example.backend.dto.ItemResponse;
import com.example.backend.exception.BadRequestException;
import com.example.backend.exception.ItemNotFoundException;
import com.example.backend.model.Item;
import com.example.backend.model.ItemStatus;
import com.example.backend.model.ItemType;
import com.example.backend.repository.ItemRepository;

@Service
public class ItemService {

    private final ItemRepository repository;
    private final MongoTemplate mongo;
    private final FileStorageService storage;

    public ItemService(ItemRepository repository, MongoTemplate mongo, FileStorageService storage) {
        this.repository = repository;
        this.mongo = mongo;
        this.storage = storage;
    }

    public ItemResponse create(ItemRequest request) {
        Item item = Item.builder()
                .itemName(request.getItemName().trim())
                .description(request.getDescription().trim())
                .category(request.getCategory())
                .type(ItemType.valueOf(request.getType()))
                .location(request.getLocation().trim())
                .date(request.getDate())
                .contactName(request.getContactName().trim())
                .contact(request.getContact().trim())
                .imageUrl(storage.store(request.getImage()))
                .status(ItemStatus.ACTIVE)
                .createdAt(Instant.now())
                .build();
        return ItemResponse.from(repository.save(item));
    }

    public ItemResponse get(String id) {
        return ItemResponse.from(find(id));
    }

    /**
     * Lists items, newest first. Every argument is optional. Resolved items are
     * left out unless includeResolved is true.
     */
    public List<ItemResponse> list(String type, String keyword, String category, boolean includeResolved) {
        List<Criteria> filters = new ArrayList<>();
        if (!includeResolved) {
            filters.add(Criteria.where("status").is(ItemStatus.ACTIVE));
        }
        if (type != null && !type.isBlank()) {
            filters.add(Criteria.where("type").is(parseType(type)));
        }
        if (category != null && !category.isBlank()) {
            filters.add(Criteria.where("category").regex("^" + Pattern.quote(category.trim()) + "$", "i"));
        }
        if (keyword != null && !keyword.isBlank()) {
            String pattern = Pattern.quote(keyword.trim());
            filters.add(new Criteria().orOperator(
                    Criteria.where("itemName").regex(pattern, "i"),
                    Criteria.where("description").regex(pattern, "i")));
        }
        Query query = new Query().with(Sort.by(Sort.Direction.DESC, "createdAt"));
        if (!filters.isEmpty()) {
            query.addCriteria(new Criteria().andOperator(filters));
        }
        return mongo.find(query, Item.class).stream().map(ItemResponse::from).toList();
    }

    public ItemResponse resolve(String id) {
        Item item = find(id);
        item.setStatus(ItemStatus.RESOLVED);
        return ItemResponse.from(repository.save(item));
    }

    public void delete(String id) {
        Item item = find(id);
        repository.delete(item);
        storage.delete(item.getImageUrl());
    }

    private Item find(String id) {
        return repository.findById(id).orElseThrow(() -> new ItemNotFoundException(id));
    }

    private ItemType parseType(String value) {
        try {
            return ItemType.valueOf(value.trim().toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new BadRequestException("Type must be LOST or FOUND");
        }
    }
}
