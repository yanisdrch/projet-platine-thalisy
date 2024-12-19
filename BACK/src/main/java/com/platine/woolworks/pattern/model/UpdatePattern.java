package com.platine.woolworks.pattern.model;

import org.hibernate.sql.Update;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class UpdatePattern {
    private Long id;
    private String name;
    private String description;
    private TypePattern type;
    private Difficulty difficulty;
    private String imageUrl;
    private String pdfUrl;

    public static Pattern toPattern(UpdatePattern updatePattern, Pattern pattern) {
        if (updatePattern.getName() != null) {
            pattern.setName(updatePattern.getName());
        }
        if (updatePattern.getDescription() != null) {
            pattern.setDescription(updatePattern.getDescription());
        }
        if (updatePattern.getType() != null) {
            pattern.setType(updatePattern.getType());
        }
        if (updatePattern.getImageUrl() != null) {
            pattern.setImageUrl(updatePattern.getImageUrl());
        }
        if (updatePattern.getPdfUrl() != null) {
            pattern.setPdfUrl(updatePattern.getPdfUrl());
        }
        return pattern;
    }
}
