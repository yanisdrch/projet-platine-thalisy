package com.platine.woolworks.comment.model.dto;

import com.platine.woolworks.pattern.model.TypePattern;
import com.platine.woolworks.comment.model.Comment;
import com.platine.woolworks.pattern.model.Pattern;
import com.platine.woolworks.pattern.model.Difficulty;
import com.platine.woolworks.authentication.domain.MyUserAuthentication;
import com.platine.woolworks.user.dto.UserDto;

import lombok.Builder;
import lombok.Getter;

import java.util.List;
import java.util.Collections;
import java.util.stream.Collectors;

@Getter
@Builder
public class CommentDto {
    private Long id;
    private String description;
    private double rating;
    private UserDto user;

    public static CommentDto fromComment(Comment comment) {
        if (comment == null) {
            throw new IllegalArgumentException("Comment cannot be null");
        }
        return CommentDto.builder()
                    .id(comment.getId())
                    .description(comment.getDescription())
                    .rating(comment.getRating())
                    .user(UserDto.fromUser(comment.getUser()))
                    .build();
    }

    public static List<CommentDto> fromCommentList(List<Comment> comments) {
        if (comments == null || comments.isEmpty()) {
            return Collections.emptyList();
        }
        return comments.stream()
                       .map(CommentDto::fromComment)
                       .collect(Collectors.toList());
    }
}
