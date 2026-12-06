package com.example.backend.dto;

import java.time.LocalDate;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.multipart.MultipartFile;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Size;
import lombok.Data;

/** Multipart form body for creating a lost or found report. */
@Data
public class ItemRequest {

    @NotBlank
    @Size(max = 100)
    private String itemName;

    @NotBlank
    @Size(max = 1000)
    private String description;

    @NotBlank
    @Pattern(regexp = "Electronics|Documents|Accessories|Books|Clothing|Other",
            message = "must be one of Electronics, Documents, Accessories, Books, Clothing, Other")
    private String category;

    @NotNull
    @Pattern(regexp = "LOST|FOUND", message = "must be LOST or FOUND")
    private String type;

    @NotBlank
    @Size(max = 150)
    private String location;

    @NotNull
    @PastOrPresent
    @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
    private LocalDate date;

    @NotBlank
    @Size(max = 100)
    private String contactName;

    @NotBlank
    @Size(max = 120)
    private String contact;

    private MultipartFile image;
}
