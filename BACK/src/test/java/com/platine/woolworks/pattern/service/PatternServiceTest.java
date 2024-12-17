package com.platine.woolworks.pattern.service;

import com.platine.woolworks.TestConfig;
import java.util.Arrays;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.any;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.MockitoAnnotations;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.platine.woolworks.authentication.domain.MyUserAuthentication;
import com.platine.woolworks.pattern.model.CreatePattern;
import com.platine.woolworks.pattern.model.Difficulty;
import com.platine.woolworks.pattern.model.Pattern;
import com.platine.woolworks.pattern.model.TypePattern;
import com.platine.woolworks.pattern.model.UpdatePattern;
import com.platine.woolworks.pattern.repository.PatternRepository;
import com.platine.woolworks.pattern.service.StorageService; 

@SpringBootTest
@Import(TestConfig.class)
public class PatternServiceTest {

    @InjectMocks
    private PatternService patternService;

    @Mock
    private PatternRepository patternRepository;

    private Pattern pattern;

    @BeforeEach
    void init() {
        MockitoAnnotations.openMocks(this);
        pattern = Pattern.builder()
        .id(1L)
        .name("test")
        .description("description")
        .user(MyUserAuthentication.builder().id(1L).email("test@test.com").username("test").password("test").build())
        .type(TypePattern.SWEATER)
        .build();
    }

    @Test
    public void testGetPattern() {
        when(patternRepository.findById(1L)).thenReturn(Optional.of(pattern));
        Pattern result = patternService.getPattern(1L);
        verify(patternRepository, times(1)).findById(1L);
        assertEquals(1L, result.getId());
    }

    @Test
    public void testGetWhenPatternDontExistPattern() {
        when(patternRepository.findById(1L)).thenReturn(Optional.empty());
        ResponseStatusException exception = assertThrows(ResponseStatusException.class, () -> {
            patternService.getPattern(1L);
        });
        verify(patternRepository, times(1)).findById(1L);
        assertEquals(exception.getStatusCode(), HttpStatus.NOT_FOUND);
    }

    @Test
    public void testGetPatterns() {
        PageRequest pageable = PageRequest.of(0, 10);
        Page<Pattern> patterns = new PageImpl<>(Arrays.asList(pattern));
        when(patternRepository.findAllByName("search", pageable, null, null)).thenReturn(patterns);
        Page<Pattern> result = patternService.getPatterns(pageable, "search", null, null);
        assertNotNull(result);
        assertEquals(patterns, result);
    }

    @Test
    public void testGetPatternsByUser() {
        PageRequest pageable = PageRequest.of(0, 10);
        Page<Pattern> patterns = new PageImpl<>(Arrays.asList(pattern));
        when(patternRepository.findByUser_IdAndName(1L, "search", pageable, null, null)).thenReturn(patterns);
        Page<Pattern> result = patternService.getPatternsByUser(1L, pageable, "search", null, null);
        assertNotNull(result);
        assertEquals(patterns, result);
    }

    @Test
    public void testCreatePattern() {
        CreatePattern createPattern = CreatePattern.builder()
            .name("Test Pattern")
            .description("Test Description")
            .user(pattern.getUser())
            .type(TypePattern.SWEATER)
            .imageUrl("https://supabase-url/storage/v1/object/public/images/test.jpg") 
            .pdfUrl("https://supabase-url/storage/v1/object/public/patterns/test.pdf") 
            .difficulty(Difficulty.BEGINNER)
            .build();

        Pattern savedPattern = Pattern.builder()
            .id(1L)
            .name("Test Pattern")
            .description("Test Description")
            .user(pattern.getUser())
            .type(TypePattern.SWEATER)
            .imageUrl("https://supabase-url/storage/v1/object/public/images/test.jpg")  
            .pdfUrl("https://supabase-url/storage/v1/object/public/patterns/test.pdf")  
            .difficulty(Difficulty.BEGINNER)
            .build();

        when(patternRepository.save(any(Pattern.class))).thenReturn(savedPattern);
        Pattern result = patternService.createPattern(createPattern);
        assertEquals(savedPattern, result);
    }

    @Test
    public void testCreatePatternWhenCreatePatternIsNull() {
            IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
                patternService.createPattern(null);
            });
            assertEquals("createPattern cannot be null", exception.getMessage());
    }

    @Test
    public void testUpdatePattern() {
        UpdatePattern updatePattern = UpdatePattern.builder()
            .id(1L)
            .name("Updated Name")
            .description("Updated Description")
            .build();

        Pattern existingPattern = new Pattern();
        existingPattern.setId(1L);
        existingPattern.setName("Old Name");

        when(patternRepository.findById(1L)).thenReturn(Optional.of(existingPattern));
        when(patternRepository.save(any(Pattern.class))).thenReturn(existingPattern);

        Pattern result = patternService.updatePattern(updatePattern);

        assertNotNull(result);
        assertEquals("Updated Name", result.getName());
    }


    @Test
    public void testUpdatePatternWhenCreatePatternIsNull() {
            IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> {
                patternService.updatePattern(null);
            });
            assertEquals("updatePattern cannot be null", exception.getMessage());
    }


    @Test
    public void testDeletePattern() {
        Pattern pattern2 = Pattern.builder()
            .id(1L)
            .name("test")
            .description("description")
            .user(pattern.getUser())
            .type(TypePattern.SWEATER)
            .build();
        when(patternRepository.findById(1L)).thenReturn(Optional.of(pattern2));
        patternService.deletePattern(1L);
        verify(patternRepository, times(1)).deleteById(pattern2.getId());
    }

    @Test
    public void testDeletePatternWhenPatternIsNull() {
        when(patternRepository.findById(1L)).thenReturn(Optional.empty());
        ResponseStatusException exception = assertThrows(ResponseStatusException.class, () -> {
            patternService.deletePattern(1L);
        });
        verify(patternRepository, times(1)).findById(1L);
        assertEquals(exception.getStatusCode(), HttpStatus.NOT_FOUND);    }
}
