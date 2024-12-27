package com.platine.woolworks.comment;

import com.platine.woolworks.TestConfig;

import java.util.Arrays;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.any;
import org.mockito.Mock;
import static org.mockito.Mockito.when;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.data.domain.PageImpl;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.security.test.context.support.WithMockUser;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import org.springframework.web.server.ResponseStatusException;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.platine.woolworks.comment.model.Comment;
import com.platine.woolworks.comment.model.CreateComment;
import com.platine.woolworks.comment.service.CommentService;

@SpringBootTest
@AutoConfigureMockMvc
@Import(TestConfig.class)
public class CommentController {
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
        when(CommentService.addComment(any(Long.class), any(Comment.class))).thenReturn(new Comment());
        mockMvc.perform(MockMvcRequestBuilders.put("/api/v1/comment/pattern/1")
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(CreateComment.builder().rating(1.0).description("test").build())))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON));
    }

}
