package com.platine.woolworks.pattern;

import com.platine.woolworks.TestConfig;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
@SpringBootTest
@AutoConfigureMockMvc
@Import(TestConfig.class)
@WithMockUser
class GenerateBeaniePatternTest {
    @Autowired
    private MockMvc mockMvc;

    private final GenerateSweaterPatternTest generateSweaterPatternTest = new GenerateSweaterPatternTest();
    @Test
    void globalContentInPdfFr() throws Exception {
        final MvcResult mvcResult = mockMvc.perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateBeanie")
                        .param("needleSize", String.valueOf(6.0))
                        .param("nbStitch", String.valueOf(10))
                        .param("nbRow", String.valueOf(10))
                        .param("name", "Pattern Name")
                        .contentType(MediaType.APPLICATION_JSON)
                        .header("Accept-Language", "fr"))
                .andExpect(status().isOk())
                .andReturn();
        final String text = generateSweaterPatternTest.getText(mvcResult);

        assertTrue(text.contains("Pattern Name"), "Le nom du patron devrait être présent.");
        assertTrue(text.contains("Bonnet"));
        assertTrue(text.contains("Montez 104 mailles sur aiguilles circulaires 3.5 mm / 40 cm. Joignez pour travailler"),
                "La description de comment on doit faire la bordure doit etre présente");
        assertTrue(text.contains("Tournez votre travail, coté envers face à vous, et tricotez en maille jersey"), "la description de la continuité de bonnet en mode normal doit être présente");
        assertTrue(text.contains("Diminution"), "Le titre 'Diminution' devrait être présent.");
        assertTrue(text.contains("Vous allez maintenant façonner le haut du bonnet à l’aide de diminutions."), "L'explication de l'étape de Diminution du bonnet devrait être présent.");
    }

    @Test
    void globalContentInPdfEn() throws Exception {
        final MvcResult mvcResult = mockMvc.perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateBeanie")
                        .param("needleSize", String.valueOf(6.0))
                        .param("nbStitch", String.valueOf(10))
                        .param("nbRow", String.valueOf(10))
                        .param("name", "Pattern Name")
                        .contentType(MediaType.APPLICATION_JSON)
                        .header("Accept-Language", "en"))
                .andExpect(status().isOk())
                .andReturn();
        final String text = generateSweaterPatternTest.getText(mvcResult);

        assertTrue(text.contains("Pattern Name"), "The pattern name should be present.");
        assertTrue(text.contains("Beanie"));
        assertTrue(text.contains("Cast on 104 stitches on 3.5 mm / 40 cm circular needles. Join to work"),
                "The description of how to make the edge should be present");
        assertTrue(text.contains("Turn your work, wrong side facing you, and knit in stockinette stitch"),
                "The description of continuing the beanie in normal mode should be present");
        assertTrue(text.contains("Decrease"), "The title 'Decrease' should be present.");
        assertTrue(text.contains("You will now shape the top of the beanie using decreases."),
                "The explanation of the beanie's Decrease step should be present.");
    }

    @Test 
    public void testNeedleSizeElementContent() throws Exception {
        final MvcResult mvcResult = mockMvc.perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateBeanie")
                .param("needleSize", String.valueOf(6.0))
                .param("nbStitch", String.valueOf(10)) 
                .param("nbRow", String.valueOf(10))
                .param("name", "Pattern Name")
                .contentType(MediaType.APPLICATION_JSON)
                .header("Accept-Language", "fr"))
                .andExpect(status().isOk())
                .andReturn();

        final String text = generateSweaterPatternTest.getText(mvcResult);

        // Test NeedleSizeElement content
        assertTrue(text.contains("Aiguilles 6.0 et 5.5"));

        // Test SampleSizeElement content  
        assertTrue(text.contains("10 mailles en largeur et 10 rangs en hauteur, en jersey, avec les aiguilles 6.0 = 10 x 10 cm."));
    }

    // Test avec la locale en anglais
    @Test
    public void testNeedleSizeElementContentEn() throws Exception {
        final MvcResult mvcResult = mockMvc.perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateBeanie")
                .param("needleSize", String.valueOf(6.0))
                .param("nbStitch", String.valueOf(10))
                .param("nbRow", String.valueOf(10)) 
                .param("name", "Pattern Name")
                .contentType(MediaType.APPLICATION_JSON)
                .header("Accept-Language", "en"))
                .andExpect(status().isOk())
                .andReturn();

        final String text = generateSweaterPatternTest.getText(mvcResult);

        // Test NeedleSizeElement content in English
        assertTrue(text.contains("Needles 6.0 and 5.5"));

        // Test SampleSizeElement content in English
        assertTrue(text.contains("10 stitches in width and 10 rows in height, in stockinette stitch, with needles 6.0 = 10 x 10 cm."));
    }
}
