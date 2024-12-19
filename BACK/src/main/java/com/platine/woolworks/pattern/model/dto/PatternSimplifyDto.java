package com.platine.woolworks.pattern.model.dto;
import com.platine.woolworks.pattern.model.Difficulty;
import com.platine.woolworks.pattern.model.Pattern;
import com.platine.woolworks.pattern.model.TypePattern;
import com.platine.woolworks.user.dto.UserDto;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class PatternSimplifyDto {
    private Long id;
    private String name;
    private UserDto user;
    private TypePattern type; 
    private Difficulty difficulty;
    private String imageUrl;
    private double rating;
    
    public static PatternSimplifyDto fromPattern(Pattern pattern) {
        if (pattern == null) {
            throw new IllegalArgumentException("Pattern cannot be null");
        }
        return PatternSimplifyDto.builder()
                    .id(pattern.getId())
                    .name(pattern.getName()) 
                    .user(UserDto.fromUser(pattern.getUser()))
                    .type(pattern.getType())
                    .difficulty(pattern.getDifficulty())
                    .imageUrl(pattern.getImageUrl())
                    .rating(pattern.getRating())
                    .build();
    }
}
