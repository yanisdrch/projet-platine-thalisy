package com.platine.woolworks.contact.model.dto;

import com.platine.woolworks.authentication.domain.MyUserAuthentication;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class Contact{
    private String email;
    private String object;
    private String content;
    private String name;
    private String username;
}
