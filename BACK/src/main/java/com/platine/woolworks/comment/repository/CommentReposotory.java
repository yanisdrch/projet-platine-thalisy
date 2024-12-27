package com.platine.woolworks.comment.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.platine.woolworks.comment.model.Comment;


public interface CommentReposotory  extends JpaRepository<Comment, Long> {
    List<Comment> findByIdPattern(Long id);
    Integer countByIdPattern(Long id);
}

