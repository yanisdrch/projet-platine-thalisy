package com.platine.woolworks.storage;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;

import com.platine.woolworks.TestConfig;
import com.platine.woolworks.pattern.service.StorageService;

import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Import(TestConfig.class)
public class StorageControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private StorageService storageService;

   @Test
    @WithMockUser
    void uploadImageFileTest() throws Exception {
        MockMultipartFile mockFile = new MockMultipartFile("file", "image.jpg", "image/jpeg", "test".getBytes());
        when(storageService.uploadImage(any())).thenReturn("http://example.com/image.jpg");

        mockMvc.perform(MockMvcRequestBuilders.multipart("/api/v1/file/upload")
                        .file(mockFile)
                        .param("fileType", "image")
                        .contentType(MediaType.MULTIPART_FORM_DATA))
                .andExpect(status().isOk())
                .andExpect(content().string("http://example.com/image.jpg"));
    }

    @Test
    @WithMockUser
    void uploadPdfFileTest() throws Exception {
        MockMultipartFile mockFile = new MockMultipartFile("file", "document.pdf", "application/pdf", "test".getBytes());
        when(storageService.uploadPdf(any())).thenReturn("http://example.com/document.pdf");

        mockMvc.perform(MockMvcRequestBuilders.multipart("/api/v1/file/upload")
                        .file(mockFile)
                        .param("fileType", "pdf")
                        .contentType(MediaType.MULTIPART_FORM_DATA))
                .andExpect(status().isOk())
                .andExpect(content().string("http://example.com/document.pdf"));
    }

}
