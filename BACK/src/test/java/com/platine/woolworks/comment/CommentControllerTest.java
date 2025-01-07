package com.platine.woolworks.comment;

import java.util.Arrays;

import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.platine.woolworks.TestConfig;
import com.platine.woolworks.authentication.domain.MyUserAuthentication;
import com.platine.woolworks.comment.model.Comment;
import com.platine.woolworks.comment.model.CreateComment;
import com.platine.woolworks.comment.service.CommentService;

@SpringBootTest
@AutoConfigureMockMvc
@Import(TestConfig.class)
public class CommentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private CommentService CommentService;

    @Test
    @WithMockUser
    public void getComment() throws Exception {
        when(CommentService.getComment(any(Long.class))).thenReturn(Arrays.asList());
        mockMvc.perform(MockMvcRequestBuilders.get("/api/v1/comment/pattern/1"))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON));
    }

    @Test
    @WithMockUser
    public void addComment() throws Exception {
        MyUserAuthentication user = MyUserAuthentication.builder()
            .username("test")
            .password("password")
            .email("test@test.com")
            .build();
        when(CommentService.addComment(any(Long.class), any(Comment.class))).thenReturn(Comment.builder().user(user).description("test").rating(1.0).build());
        mockMvc.perform(MockMvcRequestBuilders.put("/api/v1/comment/pattern/1")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper
                        .writeValueAsString(CreateComment.builder().rating(1.0).description("test").build())).with(user(user)))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON));
    }
}
