package com.platine.woolworks.user;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.platine.woolworks.authentication.domain.MyUserAuthentication;
import com.platine.woolworks.authentication.service.AuthenticationService;
import com.platine.woolworks.user.dto.UserDto;
import com.platine.woolworks.user.model.Response;
import com.platine.woolworks.user.model.UpdateRequest;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/v1/user")
public class UserController {
        @Autowired
        private AuthenticationService authenticationService;

        @Autowired
        private HttpServletRequest request;

        @Operation(summary = "Send a password reset email")
        @ApiResponses(value = {
                        @ApiResponse(responseCode = "200", description = "Password reset email sent", content = @Content(schema = @Schema(implementation = Response.class))),
                        @ApiResponse(responseCode = "400", description = "Bad request"),
                        @ApiResponse(responseCode = "500", description = "Internal server error")
        })
        @PostMapping("/send/email")
        public ResponseEntity<Response> requestPasswordReset(@RequestParam("email") String email) {
                authenticationService.sendPasswordResetEmail(email, request.getLocale().getLanguage());
                return ResponseEntity.ok(Response.builder().message("Password reset email sent.").build());
        }

        @Operation(summary = "Reset password with token email")
        @ApiResponses(value = {
                        @ApiResponse(responseCode = "200", description = "Password reset successfully", content = @Content(schema = @Schema(implementation = Response.class))),
                        @ApiResponse(responseCode = "400", description = "Bad request"),
                        @ApiResponse(responseCode = "500", description = "Internal server error")
        })
        @PostMapping("/password/email")
        public ResponseEntity<Response> resetPassword(@RequestParam("token") String token,
                        @RequestParam("newPassword") String newPassword) {
                boolean success = authenticationService.resetPasswordWithToken(token, newPassword);
                if (success) {
                        return ResponseEntity.ok(Response.builder().message("Password reset successfully.").build());
                } else {
                        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                                        .body(Response.builder().message("Invalid token.").build());
                }
        }

        @Operation(summary = "Update user")
        @ApiResponses(value = {
                        @ApiResponse(responseCode = "200", description = "User updated", content = @Content(schema = @Schema(implementation = UserDto.class))),
                        @ApiResponse(responseCode = "400", description = "Bad request"),
                        @ApiResponse(responseCode = "500", description = "Internal server error")
        })
        @PostMapping
        public ResponseEntity<UserDto> update(@RequestBody UpdateRequest request,
                        @AuthenticationPrincipal MyUserAuthentication user) {
                MyUserAuthentication userUpdated = authenticationService.updateUser(request, user);
                return ResponseEntity.ok(UserDto.builder()
                                .id(userUpdated.getId())
                                .username(userUpdated.getUsername())
                                .email(userUpdated.getEmail())
                                .imageUrl(userUpdated.getImageUrl())
                                .build());
        }

        @GetMapping
        public ResponseEntity<UserDto> getCurrentUser(@AuthenticationPrincipal MyUserAuthentication user) {
                return ResponseEntity.ok(UserDto.builder()
                                .id(user.getId())
                                .username(user.getUsername())
                                .email(user.getEmail())
                                .imageUrl(user.getImageUrl())
                                .build());
        }

        @GetMapping("/{id}")
        public ResponseEntity<UserDto> getUser(@PathVariable("id") Long id) {
                MyUserAuthentication user = authenticationService.getUserById(id);
                return ResponseEntity.ok(UserDto.builder()
                                .id(user.getId())
                                .username(user.getUsername())
                                .email(user.getEmail())
                                .imageUrl(user.getImageUrl())
                                .build());
        }

}
