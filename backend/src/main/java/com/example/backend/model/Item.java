package com.example.backend.model;

import java.time.Instant;
import java.time.LocalDate;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "items")
public class Item {

    @Id
    private String id;

    private String itemName;
    private String description;
    private String category;

    @Indexed
    private ItemType type;

    private String location;
    private LocalDate date;
    private String contactName;
    private String contact;
    private String imageUrl;

    @Indexed
    private ItemStatus status;

    private Instant createdAt;
}
