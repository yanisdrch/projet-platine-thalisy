package com.platine.woolworks.pattern;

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
import com.platine.woolworks.authentication.domain.MyUserAuthentication;
import com.platine.woolworks.pattern.model.CreatePattern;
import com.platine.woolworks.pattern.model.Difficulty;
import com.platine.woolworks.pattern.model.TypePattern;
import com.platine.woolworks.pattern.model.UpdatePattern;
import com.platine.woolworks.pattern.model.dto.PatternDto;
import com.platine.woolworks.pattern.model.dto.PatternSimplifyDto;
import com.platine.woolworks.pattern.service.PatternService;
import com.platine.woolworks.pattern.service.StorageService;

@SpringBootTest
@AutoConfigureMockMvc
@Import(TestConfig.class)
class PatternControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private PatternService patternService;

    @MockBean
    private StorageService storageService;

    @Mock
    private PatternSimplifyDto mockPatternSimplifyDto;

    private PageImpl<PatternSimplifyDto> patterns;

    private com.platine.woolworks.pattern.model.Pattern pattern;

    private MyUserAuthentication user;

    @BeforeEach
    void init() {
        user = MyUserAuthentication.builder()
                .id(1L)
                .username("test")
                .email("test@test.com")
                .build();

        patterns = new PageImpl<>(Arrays.asList(mockPatternSimplifyDto));
        pattern = com.platine.woolworks.pattern.model.Pattern.builder()
                .id(1L)
                .name("pattern")
                .type(TypePattern.SWEATER)
                .user(user)
                .description("description")
                .difficulty(Difficulty.BEGINNER)
                .imageUrl("https://test-url/storage/v1/object/public/images/test.jpg")
                .pdfUrl("https://test-url/storage/v1/object/public/patterns/test.pdf")
                .build();
    }

    @Test
    @WithMockUser
    public void generatePatternTest() throws Exception {
        mockMvc.perform(MockMvcRequestBuilders.post("/api/v1/pattern/generate")
                .param("needleSize", String.valueOf(6.0))
                .param("nbStitch", String.valueOf(10))
                .param("nbRow", String.valueOf(10))
                .param("name", pattern.getName())
                .param("sleeveLengthEnum", String.valueOf(SleeveLengthEnum.STANDARD))
                .param("bodyLengthEnum", String.valueOf(BodyLengthEnum.STANDARD))
                .param("bodyWidthEnum", String.valueOf(BodyWidthEnum.MEDIUM))
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_OCTET_STREAM));
    }

    @Test
    @WithMockUser
    public void getPatternTest() throws Exception {
        when(patternService.getPattern(1L)).thenReturn(pattern);
        mockMvc.perform(MockMvcRequestBuilders.get("/api/v1/pattern/1")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON));
    }

    @Test
    @WithMockUser
    public void getWithNotFoundErrorTest() throws Exception {
        when(patternService.getPattern(1L))
                .thenThrow(new ResponseStatusException(HttpStatus.NOT_FOUND, "Pattern does not exist"));
        mockMvc.perform(MockMvcRequestBuilders.get("/api/v1/pattern/1")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isNotFound());
    }

    @Test
    @WithMockUser
    public void deletePatternTest() throws Exception {
        when(patternService.deletePattern(1L)).thenReturn(pattern);
        mockMvc.perform(MockMvcRequestBuilders.delete("/api/v1/pattern/1")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk());
    }

    @Test
    @WithMockUser
    public void deleteWithNotFoundErrorTest() throws Exception {
        when(patternService.deletePattern(1L))
                .thenThrow(new ResponseStatusException(HttpStatus.NOT_FOUND, "Pattern does not exist"));
        mockMvc.perform(MockMvcRequestBuilders.delete("/api/v1/pattern/1")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isNotFound());
    }

    @Test
    @WithMockUser
    public void updatePatternTest() throws Exception {
        PatternDto patternDto = PatternDto.fromPattern(pattern);
        MockMultipartFile imageFile = new MockMultipartFile("image", "image.jpg", "image/jpeg", "test".getBytes());
        MockMultipartFile pdfFile = new MockMultipartFile("pdf", "test.pdf", "application/pdf", "test".getBytes());

        when(storageService.uploadImage(any())).thenReturn("https://test-url/storage/v1/object/public/images/test.jpg");
        when(storageService.uploadPdf(any())).thenReturn("https://test-url/storage/v1/object/public/patterns/test.pdf");
        when(patternService.updatePattern(any(UpdatePattern.class))).thenReturn(pattern);

        mockMvc.perform(MockMvcRequestBuilders
                .multipart("/api/v1/pattern")
                .file(imageFile)
                .file(pdfFile)
                .param("id", String.valueOf(pattern.getId()))
                .param("name", pattern.getName())
                .param("description", pattern.getDescription())
                .param("type", pattern.getType().toString())
                .param("difficulty", pattern.getDifficulty().toString())
                .contentType(MediaType.MULTIPART_FORM_DATA)
                .with(request -> {
                    request.setMethod("PUT");
                    return request;
                }))
                .andExpect(status().isOk())
                .andExpect(content().json(objectMapper.writeValueAsString(patternDto)));
    }

    @Test
    @WithMockUser
    public void updateWithNotFoundErrorTest() throws Exception {
        when(patternService.updatePattern(any(UpdatePattern.class)))
                .thenThrow(new ResponseStatusException(HttpStatus.NOT_FOUND, "Pattern does not exist"));
        mockMvc.perform(MockMvcRequestBuilders
                .multipart("/api/v1/pattern")
                .param("id", String.valueOf(pattern.getId()))
                .param("name", pattern.getName())
                .param("description", pattern.getDescription())
                .param("type", pattern.getType().toString())
                .param("difficulty", pattern.getDifficulty().toString())
                .contentType(MediaType.MULTIPART_FORM_DATA)
                .with(request -> {
                    request.setMethod("PUT");
                    return request;
                }))
                .andExpect(status().isNotFound());
    }

    @Test
    @WithMockUser
    public void createPatternTest() throws Exception {
        PatternDto patternDto = PatternDto.fromPattern(pattern);
        MockMultipartFile imageFile = new MockMultipartFile("image", "image.jpg", "image/jpeg", "test".getBytes());
        MockMultipartFile pdfFile = new MockMultipartFile("pdf", "test.pdf", "application/pdf", "test".getBytes());

        when(storageService.uploadImage(any())).thenReturn("https://test-url/storage/v1/object/public/images/test.jpg");
        when(storageService.uploadPdf(any())).thenReturn("https://test-url/storage/v1/object/public/patterns/test.pdf");
        when(patternService.createPattern(any(CreatePattern.class))).thenReturn(pattern);

        mockMvc.perform(MockMvcRequestBuilders
                .multipart("/api/v1/pattern")
                .file(imageFile)
                .file(pdfFile)
                .param("name", pattern.getName())
                .param("description", pattern.getDescription())
                .param("type", pattern.getType().toString())
                .param("difficulty", pattern.getDifficulty().toString())
                .contentType(MediaType.MULTIPART_FORM_DATA_VALUE)
                .with(user(user)))
                .andExpect(status().isOk())
                .andExpect(content().json(objectMapper.writeValueAsString(patternDto)));
    }

}
