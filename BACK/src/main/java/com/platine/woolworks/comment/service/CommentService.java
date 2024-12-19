package com.platine.woolworks.comment.service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.platine.woolworks.comment.model.Comment;
import com.platine.woolworks.comment.repository.CommentReposotory;
import com.platine.woolworks.pattern.model.Pattern;
import com.platine.woolworks.pattern.service.PatternService;

@Service
public class CommentService {

    @Autowired
    private CommentReposotory commentReposotory;

    @Autowired
    private PatternService patternService;

    public List<Comment> getComment(Long id) {
        Pattern pattern = this.patternService.getPattern(id);
        List<Long> listCommentId = pattern.getComments();
        if (listCommentId == null || listCommentId.isEmpty()) {
            return Collections.emptyList();
        }
        List<Comment> comments = new ArrayList<>();
        listCommentId.forEach(commentId -> {
            this.commentReposotory.findById(commentId).ifPresent(comments::add);
        });
        return comments;
    }

    public Comment addComment(Long id, Comment comment) {
        if (comment == null) {
            throw new IllegalArgumentException("Comment cannot be null");
        }
        Comment commentSaving = this.commentReposotory.save(comment);
        this.patternService.addComment(id, commentSaving.getId(), commentSaving.getRating());
        return commentSaving;
    }
}
