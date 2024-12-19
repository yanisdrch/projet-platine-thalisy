package com.platine.woolworks.comment.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.platine.woolworks.comment.model.Comment;


public interface CommentReposotory  extends JpaRepository<Comment, Long> {
}

