package com.example.backend.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.example.backend.model.Item;

public interface ItemRepository extends MongoRepository<Item, String> {
}
