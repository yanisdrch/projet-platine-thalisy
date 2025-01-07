package com.platine.woolworks.user.model;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
public class UpdateRequest{
    private String username;
    private String password;
    private String imageUrl;
}
