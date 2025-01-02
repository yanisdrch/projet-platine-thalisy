package com.platine.woolworks.contact;

import org.json.JSONObject;
import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doNothing;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.platine.woolworks.TestConfig;
import com.platine.woolworks.contact.model.dto.Contact;
import com.platine.woolworks.user.EmailService;

@SpringBootTest
@AutoConfigureMockMvc
@Import(TestConfig.class)
public class ContactControllerTest {

    @MockBean
    private EmailService emailService;

    @Autowired
    private MockMvc mockMvc;

    @Test
    @WithMockUser
    public void sendEmailTest() throws Exception {
        Contact contact = Contact.builder().email("email@test.com").content("content").object("object").build();
        doNothing().when(emailService).sendEmail(eq(contact), any(JSONObject.class));
        mockMvc.perform(MockMvcRequestBuilders.post("/api/v1/contact")
                .content(new ObjectMapper().writeValueAsString(contact))
                .contentType(MediaType.APPLICATION_JSON)
                .header("Accept-Language", "fr")
                )
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("Confirm receive the message"));
    }

}
