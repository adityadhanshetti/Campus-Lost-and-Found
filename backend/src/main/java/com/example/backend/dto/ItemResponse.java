package com.example.backend.dto;

import java.time.Instant;
import java.time.LocalDate;

import com.example.backend.model.Item;

public record ItemResponse(
        String id,
        String itemName,
        String description,
        String category,
        String type,
        String location,
        LocalDate date,
        String contactName,
        String contact,
        String imageUrl,
        String status,
        Instant createdAt) {

    public static ItemResponse from(Item i) {
        return new ItemResponse(i.getId(), i.getItemName(), i.getDescription(), i.getCategory(),
                i.getType().name(), i.getLocation(), i.getDate(), i.getContactName(), i.getContact(),
                i.getImageUrl(), i.getStatus().name(), i.getCreatedAt());
    }
}
