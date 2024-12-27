package com.platine.woolworks.comment.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.platine.woolworks.comment.model.Comment;
import com.platine.woolworks.comment.repository.CommentReposotory;
import com.platine.woolworks.pattern.service.PatternService;

@Service
public class CommentService {

    @Autowired
    private CommentReposotory commentReposotory;

    @Autowired
    private PatternService patternService;

    public List<Comment> getComment(Long id) {
        return this.commentReposotory.findByIdPattern(id);
    }

    public Comment addComment(Long id, Comment comment) {
        if (comment == null) {
            throw new IllegalArgumentException("Comment cannot be null");
        }
        Comment commentSaving = this.commentReposotory.save(comment);
        Integer numberPattern = this.commentReposotory.countByIdPattern(id);
        this.patternService.addComment(id, comment.getRating(), numberPattern);
        return commentSaving;
    }
}
