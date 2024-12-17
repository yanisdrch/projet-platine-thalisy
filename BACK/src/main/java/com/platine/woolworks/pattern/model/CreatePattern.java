package com.platine.woolworks.pattern.model;

import com.platine.woolworks.authentication.domain.MyUserAuthentication;

import lombok.Builder;
import lombok.Getter;


@Getter
@Builder
public class CreatePattern {
    private String name;
    private String description;
    private  MyUserAuthentication user;
    private TypePattern type;
    private Difficulty difficulty;
    private String imageUrl;
    private String pdfUrl;
}
