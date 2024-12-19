package com.platine.woolworks.pattern.model.dto;

import com.platine.woolworks.pattern.model.TypePattern;
import com.platine.woolworks.pattern.model.Pattern;
import com.platine.woolworks.pattern.model.Difficulty;
import com.platine.woolworks.authentication.domain.MyUserAuthentication;
import com.platine.woolworks.user.dto.UserDto;

import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class PatternDto {
    private Long id;
    private String name;
    private String description;
    private UserDto user;
    private TypePattern type; 
    private Difficulty difficulty;
    private String imageUrl;
    private String pdfUrl;   
    private List<Long> comments; 
    private double rating;
    
    public static PatternDto fromPattern(Pattern pattern) {
        if (pattern == null) {
            throw new IllegalArgumentException("Pattern cannot be null");
        }
        return PatternDto.builder()
                    .id(pattern.getId())
                    .name(pattern.getName()) 
                    .description(pattern.getDescription())
                    .user(UserDto.fromUser(pattern.getUser()))
                    .type(pattern.getType())
                    .difficulty(pattern.getDifficulty())
                    .imageUrl(pattern.getImageUrl())
                    .pdfUrl(pattern.getPdfUrl())
                    .comments(pattern.getComments())
                    .rating(pattern.getRating())
                    .build();
    }
}
