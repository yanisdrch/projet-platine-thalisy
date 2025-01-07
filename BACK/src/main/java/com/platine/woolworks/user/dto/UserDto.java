package com.platine.woolworks.user.dto;

import com.platine.woolworks.authentication.domain.MyUserAuthentication;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class UserDto{
    private Long id;
    private String username;
    private String email;
    private String imageUrl;

    public static UserDto fromUser(MyUserAuthentication user){
        if(user == null){
            throw new IllegalArgumentException("User cannot be null");
        }
        return UserDto.builder()
            .id(user.getId())
            .username(user.getUsername())
            .email(user.getEmail())
            .imageUrl(user.getImageUrl())
            .build();
    }
}
