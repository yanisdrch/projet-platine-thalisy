package com.platine.woolworks.comment.model;

import com.platine.woolworks.authentication.domain.MyUserAuthentication;

import lombok.Builder;
import lombok.Getter;


@Getter
@Builder
public class CreateComment {
    private String description;
    private double rating;
}
