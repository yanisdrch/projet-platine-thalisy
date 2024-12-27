package com.platine.woolworks.comment.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.platine.woolworks.authentication.domain.MyUserAuthentication;
import com.platine.woolworks.comment.model.Comment;
import com.platine.woolworks.comment.model.CreateComment;
import com.platine.woolworks.comment.model.dto.CommentDto;
import com.platine.woolworks.comment.service.CommentService;


@RestController
@RequestMapping("/api/v1/comment")
public class CommentController {

    @Autowired
    private CommentService commentService;

    @GetMapping(value = "/pattern/{idPattern}")
    public ResponseEntity<List<CommentDto>> getComment(@PathVariable Long idPattern) {
        List<Comment> comments = commentService.getComment(idPattern);
        return ResponseEntity.ok(CommentDto.fromCommentList(comments));
    }


    @PutMapping(value = "/pattern/{idPattern}")
    public ResponseEntity<CommentDto> addComment(@PathVariable Long idPattern, @RequestBody CreateComment createComment,
    @AuthenticationPrincipal MyUserAuthentication user
    ) {
        Comment comment = Comment.builder()
            .user(user)
            .description(createComment.getDescription())
            .rating(createComment.getRating())
            .idPattern(idPattern)
            .build();
        Comment pattern = commentService.addComment(idPattern, comment);
        return ResponseEntity.ok(CommentDto.fromComment(pattern));
    }
}
