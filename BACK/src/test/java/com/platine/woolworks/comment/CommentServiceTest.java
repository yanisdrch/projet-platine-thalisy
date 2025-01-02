package com.platine.woolworks.comment;


import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.when;
import org.mockito.MockitoAnnotations;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;

import com.platine.woolworks.TestConfig;
import com.platine.woolworks.authentication.domain.MyUserAuthentication;
import com.platine.woolworks.comment.model.Comment;
import com.platine.woolworks.comment.repository.CommentRepository;
import com.platine.woolworks.comment.service.CommentService;
import com.platine.woolworks.pattern.model.Pattern;
import com.platine.woolworks.pattern.model.TypePattern;
import com.platine.woolworks.pattern.service.PatternService;


@SpringBootTest
@Import(TestConfig.class)
public class CommentServiceTest {
    
    @InjectMocks
    private CommentService commentService;

    @Mock
    private CommentRepository commentRepository;


    @Mock
    private PatternService patternService;

    private Comment comment;
    private Pattern pattern;
    
    @BeforeEach
    void init() {
        MockitoAnnotations.openMocks(this);
        comment = Comment.builder()
        .id(1L)
        .description("test")
        .rating(1.0)
        .user(MyUserAuthentication.builder().id(1L).email("test@test.com").username("test").password("test").build())
        .idPattern(1L)
        .build();
        pattern = Pattern.builder()
        .id(1L)
        .name("test")
        .description("description")
        .user(MyUserAuthentication.builder().id(1L).email("test@test.com").username("test").password("test").build())
        .type(TypePattern.SWEATER)
        .build();
    }

    @Test
    public void testGetComment() {
        when(commentRepository.findByIdPattern(comment.getId())).thenReturn(List.of(comment));
        List<Comment> lists = commentService.getComment(pattern.getId());
        assertEquals(1, lists.size());
        assertEquals(comment, lists.get(0));
    }

    @Test
    public void testGetEmptyListComment() {
        when(patternService.getPattern(1L)).thenReturn(Pattern.builder()
        .id(1L)
        .name("test")
        .description("description")
        .user(MyUserAuthentication.builder().id(1L).email("test@test.com").username("test").password("test").build())
        .type(TypePattern.SWEATER)
        .build());
        List<Comment> result = commentService.getComment(1L);
        List<Comment> lists = commentService.getComment(pattern.getId());
        assertEquals(0, result.size());
        assertEquals(0, lists.size());
    }

    @Test
    public void testAddComment() {
        when(commentRepository.save(comment)).thenReturn(comment);
        when(patternService.addComment(1L, comment.getRating(), 1)).thenReturn(pattern);
        Comment result = commentService.addComment(1L, comment);
        assertEquals(comment, result);
    }
}
