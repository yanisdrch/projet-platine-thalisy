package com.platine.woolworks.pattern;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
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

import com.platine.woolworks.TestConfig;

@SpringBootTest
@AutoConfigureMockMvc
@Import(TestConfig.class)
@WithMockUser
class GenerateSweaterPatternTest {

        @Autowired
        private MockMvc mockMvc;
        private byte[] bytes;

        @Test
        public void globalContentInPdfFr() throws Exception {
                final MvcResult mvcResult = mockMvc.perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateSweater")
                                .param("needleSize", String.valueOf(6.0))
                                .param("nbStitch", String.valueOf(10))
                                .param("nbRow", String.valueOf(10))
                                .param("name", "Pattern Name")
                                .param("sleeveLengthEnum", String.valueOf(SleeveLengthEnum.STANDARD))
                                .param("bodyLengthEnum", String.valueOf(BodyLengthEnum.STANDARD))
                                .param("bodyWidthEnum", String.valueOf(BodyWidthEnum.MEDIUM))
                                .contentType(MediaType.APPLICATION_JSON)
                                .header("Accept-Language", "fr"))
                                .andExpect(status().isOk())
                                .andReturn();
                final String text = getText(mvcResult);

                assertTrue(text.contains("Pattern Name"), "Le nom du patron devrait être présent.");
                assertTrue(text.contains("Explication"), "Le titre 'Explication' devrait être présent.");
                assertTrue(text.contains("Pour tricoter le devant"),
                                "Le titre 'Pour tricoter le devant' devrait être présent.");
                assertTrue(text.contains("Pour tricoter le dos"),
                                "Le titre 'Pour tricoter le dos' devrait être présent.");
                assertTrue(text.contains("Manche"), "Le titre 'Manche' devrait être présent.");
                assertTrue(text.contains("Finition"), "Le titre 'Finition' devrait être présent.");
        }

        /**
         * This test verify that the stitch and row given in the sample is apply
         */
        @Test
        public void goodSample() throws Exception {
                final MvcResult mvcResult = mockMvc
                                .perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateSweater")
                                                .param("needleSize", String.valueOf(6.0))
                                                .param("nbStitch", String.valueOf(15))
                                                .param("nbRow", String.valueOf(20))
                                                .param("name", "Pattern Name")
                                                .param("bodyLengthEnum", String.valueOf(BodyLengthEnum.STANDARD))
                                                .param("sleeveLengthEnum", String.valueOf(SleeveLengthEnum.STANDARD))
                                                .param("bodyWidthEnum", String.valueOf(BodyWidthEnum.MEDIUM))
                                                .contentType(MediaType.APPLICATION_JSON)
                                                .header("Accept-Language", "fr"))
                                .andExpect(status().isOk())
                                .andReturn();
                final String text = getText(mvcResult);

                assertTrue(text.contains("Monter 90 mailles."));
                assertTrue(text.contains(
                                "Tricoter 40 mailles, rabattre les 12 mailles suivantes et tricoter les 40 dernières"));
                assertTrue(text.contains("Tricoter un rang puis sur le suivant rabattre les 5 premières mailles."));
                assertTrue(text.contains("Tricoter un rang puis sur le suivant rabattre les 3 premières mailles."));
                assertTrue(text.contains("Tricoter 1 rangs puis sur le suivant rabattre la première maille."));
                assertTrue(text.contains("Tricoter 1 rangs puis sur le suivant rabattre la première maille."));
                assertTrue(text.contains("Tricoter 3 rangs puis sur le suivant rabattre la première maille."));
                assertTrue(text.contains("Tricoter 4 rangs puis sur le suivant rabattre la première maille."));
                assertTrue(text.contains("Tricoter 7 rangs."));
                assertTrue(text.contains("Rabattre les 30 mailles restantes pour"));
                assertTrue(text.contains("encolure mais en rabattant tout de\nsuite 5 mailles."));
                assertTrue(text.contains("Placer un marqueur de maille après la 30e maille et avant la 60e maille."));
                assertTrue(text.contains("Monter 59 mailles."));
                assertTrue(text.contains("Reprendre sur vos aiguilles les 77 mailles qui composent le col."));
        }

        /**
         * This test verify that the stitch and row given in the sample is apply
         */
        @Test
        public void OriginSample() throws Exception {
                final MvcResult mvcResult = mockMvc
                                .perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateSweater")
                                                .param("needleSize", String.valueOf(6.0))
                                                .param("nbStitch", String.valueOf(18))
                                                .param("nbRow", String.valueOf(28))
                                                .param("name", "Pattern Name")
                                                .param("bodyLengthEnum", String.valueOf(BodyLengthEnum.STANDARD))
                                                .param("sleeveLengthEnum", String.valueOf(SleeveLengthEnum.STANDARD))
                                                .param("bodyWidthEnum", String.valueOf(BodyWidthEnum.MEDIUM))
                                                .contentType(MediaType.APPLICATION_JSON)
                                                .header("Accept-Language", "fr"))
                                .andExpect(status().isOk())
                                .andReturn();
                final String text = getText(mvcResult);

                assertTrue(text.contains("Monter 108 mailles."));
                assertTrue(text.contains(
                                "Tricoter 47 mailles, rabattre les 14 mailles suivantes et tricoter les 47 dernières"));
                assertTrue(text.contains("Tricoter un rang puis sur le suivant rabattre les 5 premières mailles."));
                assertTrue(text.contains("Tricoter un rang puis sur le suivant rabattre les 3 premières mailles."));
                assertTrue(text.contains("Tricoter 1 rangs puis sur le suivant rabattre la première maille."));
                assertTrue(text.contains("Tricoter 3 rangs puis sur le suivant rabattre la première maille."));
                assertTrue(text.contains("Tricoter 5 rangs puis sur le suivant rabattre la première maille."));
                assertTrue(text.contains("Tricoter 9 rangs."));
                assertTrue(text.contains("Rabattre les 36 mailles restantes pour"));
                assertTrue(text.contains("encolure mais en rabattant tout de\nsuite 5 mailles."));
                assertTrue(text.contains("Placer un marqueur de maille après la 36e maille et avant la 72e maille."));
                assertTrue(text.contains("Monter 70 mailles."));
                assertTrue(text.contains("Reprendre sur vos aiguilles les 92 mailles qui composent le col."));
        }

        @Test
        public void globalContentInPdfEn() throws Exception {
                final MvcResult mvcResult = mockMvc.perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateSweater")
                                .param("needleSize", String.valueOf(6.0))
                                .param("nbStitch", String.valueOf(10))
                                .param("nbRow", String.valueOf(10))
                                .param("name", "Pattern Name")
                                .param("bodyLengthEnum", String.valueOf(BodyLengthEnum.STANDARD))
                                .param("sleeveLengthEnum", String.valueOf(SleeveLengthEnum.STANDARD))
                                .param("bodyWidthEnum", String.valueOf(BodyWidthEnum.MEDIUM))
                                .contentType(MediaType.APPLICATION_JSON)
                                .header("Accept-Language", "fr"))
                                .andExpect(status().isOk())
                                .andReturn();
                final String text = getText(mvcResult);

                assertTrue(text.contains("Pattern Name"), "Le nom du patron devrait être présent.");
                assertTrue(text.contains("Explication"), "Le titre 'Explanation' devrait être présent.");
                assertTrue(text.contains("Pour tricoter le devant"),
                                "Le titre 'Pour tricoter le devant' devrait être présent.");
                assertTrue(text.contains("Pour tricoter le dos"),
                                "Le titre 'Pour tricoter le dos' devrait être présent.");
                assertTrue(text.contains("Manche"), "Le titre 'Sleeve' devrait être présent.");
                assertTrue(text.contains("Finition"), "Le titre 'Finishing stage' devrait être présent.");
        }

        @Test
        public void callWithoutStitch() throws Exception {
                mockMvc.perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateSweater?nbRow=20")
                                .contentType(MediaType.APPLICATION_JSON))
                                .andExpect(status().isBadRequest());
        }

        @Test
        public void callWithoutParam() throws Exception {
                mockMvc.perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateSweater")
                                .contentType(MediaType.APPLICATION_JSON))
                                .andExpect(status().isBadRequest());
        }

        @Test
        public void callWithoutRow() throws Exception {
                mockMvc.perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateSweater?nbStitch=15")
                                .contentType(MediaType.APPLICATION_JSON))
                                .andExpect(status().isBadRequest());
        }

        @Test
        public void callWithWrongTypeRow() throws Exception {
                mockMvc.perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateSweater?nbStitch=15&nbRow=a")
                                .contentType(MediaType.APPLICATION_JSON))
                                .andExpect(status().isBadRequest());
        }

        /**
         * This test verify that the stitch and row given in the sample is apply
         */
        @Test
        public void littleBodyLength() throws Exception {
                final MvcResult mvcResult = mockMvc
                                .perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateSweater")
                                                .param("needleSize", String.valueOf(6.0))
                                                .param("nbStitch", String.valueOf(18))
                                                .param("nbRow", String.valueOf(28))
                                                .param("name", "Pattern Name")
                                                .param("bodyLengthEnum", String.valueOf(BodyLengthEnum.SHORT))
                                                .param("sleeveLengthEnum", String.valueOf(SleeveLengthEnum.STANDARD))
                                                .param("bodyWidthEnum", String.valueOf(BodyWidthEnum.MEDIUM))
                                                .contentType(MediaType.APPLICATION_JSON)
                                                .header("Accept-Language", "fr"))
                                .andExpect(status().isOk())
                                .andReturn();
                final String text = getText(mvcResult);

                assertTrue(text.contains(
                                "Continuer à tricoter en jersey jusqu'à ce que la pièce mesure 46 cm et terminer sur\n"
                                                +
                                                "un rang envers."));
                assertTrue(text.contains("Continuer à tricoter en jersey jusqu'à ce que la pièce mesure 56 cm."));
        }

        /**
         * This test verify that the stitch and row given in the sample is apply
         */
        @Test
        public void standardBodyLength() throws Exception {
                final MvcResult mvcResult = mockMvc
                                .perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateSweater")
                                                .param("needleSize", String.valueOf(6.0))
                                                .param("nbStitch", String.valueOf(18))
                                                .param("nbRow", String.valueOf(28))
                                                .param("name", "Pattern Name")
                                                .param("bodyLengthEnum", String.valueOf(BodyLengthEnum.STANDARD))
                                                .param("sleeveLengthEnum", String.valueOf(SleeveLengthEnum.STANDARD))
                                                .param("bodyWidthEnum", String.valueOf(BodyWidthEnum.MEDIUM))
                                                .contentType(MediaType.APPLICATION_JSON)
                                                .header("Accept-Language", "fr"))
                                .andExpect(status().isOk())
                                .andReturn();
                final String text = getText(mvcResult);

                assertTrue(text.contains(
                                "Continuer à tricoter en jersey jusqu'à ce que la pièce mesure 47 cm et terminer sur\n"
                                                +
                                                "un rang envers."));
                assertTrue(text.contains("Continuer à tricoter en jersey jusqu'à ce que la pièce mesure 57 cm."));
        }

        /**
         * This test verify that the stitch and row given in the sample is apply
         */
        @Test
        public void bigBodyLength() throws Exception {
                final MvcResult mvcResult = mockMvc
                                .perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateSweater")
                                                .param("needleSize", String.valueOf(6.0))
                                                .param("nbStitch", String.valueOf(18))
                                                .param("nbRow", String.valueOf(28))
                                                .param("name", "Pattern Name")
                                                .param("bodyLengthEnum", String.valueOf(BodyLengthEnum.LONG))
                                                .param("sleeveLengthEnum", String.valueOf(SleeveLengthEnum.STANDARD))
                                                .param("bodyWidthEnum", String.valueOf(BodyWidthEnum.MEDIUM))
                                                .contentType(MediaType.APPLICATION_JSON)
                                                .header("Accept-Language", "fr"))
                                .andExpect(status().isOk())
                                .andReturn();
                final String text = getText(mvcResult);

                assertTrue(text.contains(
                                "Continuer à tricoter en jersey jusqu'à ce que la pièce mesure 49 cm et terminer sur\n"
                                                +
                                                "un rang envers."));
                assertTrue(text.contains("Continuer à tricoter en jersey jusqu'à ce que la pièce mesure 59 cm."));
        }

        public String getText(final MvcResult mvcResult) throws IOException {
                this.bytes = mvcResult.getResponse().getContentAsByteArray();
                try (final FileOutputStream fileOutputStream = new FileOutputStream("patron.pdf")) {
                        fileOutputStream.write(bytes);
                } catch (final IOException e) {
                        e.printStackTrace();
                }

                final PDDocument document = Loader.loadPDF(new File("patron.pdf"));
                final PDFTextStripper pdfStripper = new PDFTextStripper();
                final String text = pdfStripper.getText(document);
                document.close();
                return text;
        }

        @Test
        public void littleSleeveLength() throws Exception {
                final MvcResult mvcResult = mockMvc
                                .perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateSweater")
                                                .param("needleSize", String.valueOf(6.0))
                                                .param("nbStitch", String.valueOf(18))
                                                .param("nbRow", String.valueOf(28))
                                                .param("name", "Pattern Name")
                                                .param("bodyLengthEnum", String.valueOf(BodyLengthEnum.STANDARD))
                                                .param("sleeveLengthEnum", String.valueOf(SleeveLengthEnum.SHORT))
                                                .param("bodyWidthEnum", String.valueOf(BodyWidthEnum.MEDIUM))
                                                .contentType(MediaType.APPLICATION_JSON)
                                                .header("Accept-Language", "fr"))
                                .andExpect(status().isOk())
                                .andReturn();
                final String text = getText(mvcResult);

                assertTrue(text.contains("Monter 66 mailles."));
                assertTrue(text.contains(
                                "Continuer en jersey en ajoutant une maille au début et à la fin d’un rang tous les 8\n"
                                                +
                                                "cm."));
                assertTrue(text.contains("Continuer de tricoter jusqu’à obtenir une hauteur de 45 cm."));
        }

        @Test
        public void standardSleeveLength() throws Exception {
                final MvcResult mvcResult = mockMvc
                                .perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateSweater")
                                                .param("needleSize", String.valueOf(6.0))
                                                .param("nbStitch", String.valueOf(18))
                                                .param("nbRow", String.valueOf(28))
                                                .param("name", "Pattern Name")
                                                .param("bodyLengthEnum", String.valueOf(BodyLengthEnum.STANDARD))
                                                .param("sleeveLengthEnum", String.valueOf(SleeveLengthEnum.STANDARD))
                                                .param("bodyWidthEnum", String.valueOf(BodyWidthEnum.MEDIUM))
                                                .contentType(MediaType.APPLICATION_JSON)
                                                .header("Accept-Language", "fr"))
                                .andExpect(status().isOk())
                                .andReturn();
                final String text = getText(mvcResult);
                assertTrue(text.contains("Monter 70 mailles."));
                assertTrue(text.contains(
                                "Continuer en jersey en ajoutant une maille au début et à la fin d’un rang tous les 8\n"
                                                +
                                                "cm."));
                // assertTrue(text.contains("Continuer de tricoter jusqu’à obtenir une hauteur
                // de 44,5 cm."));
        }

        @Test
        public void bigSleeveLength() throws Exception {
                final MvcResult mvcResult = mockMvc
                                .perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateSweater")
                                                .param("needleSize", String.valueOf(6.0))
                                                .param("nbStitch", String.valueOf(18))
                                                .param("nbRow", String.valueOf(28))
                                                .param("name", "Pattern Name")
                                                .param("bodyLengthEnum", String.valueOf(BodyLengthEnum.STANDARD))
                                                .param("sleeveLengthEnum", String.valueOf(SleeveLengthEnum.LONG))
                                                .param("bodyWidthEnum", String.valueOf(BodyWidthEnum.MEDIUM))
                                                .contentType(MediaType.APPLICATION_JSON)
                                                .header("Accept-Language", "fr"))
                                .andExpect(status().isOk())
                                .andReturn();
                final String text = getText(mvcResult);

                assertTrue(text.contains("Monter 76 mailles."));
                assertTrue(text.contains(
                                "Continuer en jersey en ajoutant une maille au début et à la fin d’un rang tous les 8\n"
                                                +
                                                "cm."));
                // assertTrue(text.contains("Continuer de tricoter jusqu’à obtenir une hauteur
                // de 42,5 cm."));
        }

        @Test
        public void littleBodyWidth() throws Exception {
                final MvcResult mvcResult = mockMvc
                                .perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateSweater")
                                                .param("needleSize", String.valueOf(6.0))
                                                .param("nbStitch", String.valueOf(18))
                                                .param("nbRow", String.valueOf(28))
                                                .param("name", "Pattern Name")
                                                .param("bodyLengthEnum", String.valueOf(BodyLengthEnum.STANDARD))
                                                .param("sleeveLengthEnum", String.valueOf(SleeveLengthEnum.STANDARD))
                                                .param("bodyWidthEnum", String.valueOf(BodyWidthEnum.SMALL))
                                                .contentType(MediaType.APPLICATION_JSON)
                                                .header("Accept-Language", "fr"))
                                .andExpect(status().isOk())
                                .andReturn();
                final String text = getText(mvcResult);

                assertTrue(text.contains("Monter 102 mailles."));
                assertTrue(text.contains(
                                "Tricoter 44 mailles, rabattre les 14 mailles suivantes et tricoter les 44 dernières\n"
                                                +
                                                "mailles."));
                assertTrue(text.contains("Rabattre les 33 mailles restantes pour l’épaule."));
                assertTrue(text.contains("Monter 102 mailles."));
                assertTrue(text.contains("Placer un marqueur de maille après la 33e maille et avant la 69e maille."));
                assertTrue(text.contains("Reprendre sur vos aiguilles les 92 mailles qui composent le col."));
        }

        @Test
        public void standardBodyWidth() throws Exception {
                final MvcResult mvcResult = mockMvc
                                .perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateSweater")
                                                .param("needleSize", String.valueOf(6.0))
                                                .param("nbStitch", String.valueOf(18))
                                                .param("nbRow", String.valueOf(28))
                                                .param("name", "Pattern Name")
                                                .param("bodyLengthEnum", String.valueOf(BodyLengthEnum.STANDARD))
                                                .param("sleeveLengthEnum", String.valueOf(SleeveLengthEnum.STANDARD))
                                                .param("bodyWidthEnum", String.valueOf(BodyWidthEnum.MEDIUM))
                                                .contentType(MediaType.APPLICATION_JSON)
                                                .header("Accept-Language", "fr"))
                                .andExpect(status().isOk())
                                .andReturn();
                final String text = getText(mvcResult);

                assertTrue(text.contains("Monter 108 mailles."));
                assertTrue(text.contains(
                                "Tricoter 47 mailles, rabattre les 14 mailles suivantes et tricoter les 47 dernières\n"
                                                +
                                                "mailles."));
                assertTrue(text.contains("Rabattre les 36 mailles restantes pour l’épaule."));
                assertTrue(text.contains("Monter 108 mailles."));
                assertTrue(text.contains("Placer un marqueur de maille après la 36e maille et avant la 72e maille."));
                assertTrue(text.contains("Reprendre sur vos aiguilles les 92 mailles qui composent le col."));
        }

        @Test
        public void bigBodyWidth() throws Exception {
                final MvcResult mvcResult = mockMvc
                                .perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateSweater")
                                                .param("needleSize", String.valueOf(6.0))
                                                .param("nbStitch", String.valueOf(18))
                                                .param("nbRow", String.valueOf(28))
                                                .param("name", "Pattern Name")
                                                .param("bodyLengthEnum", String.valueOf(BodyLengthEnum.STANDARD))
                                                .param("sleeveLengthEnum", String.valueOf(SleeveLengthEnum.STANDARD))
                                                .param("bodyWidthEnum", String.valueOf(BodyWidthEnum.LARGE))
                                                .contentType(MediaType.APPLICATION_JSON)
                                                .header("Accept-Language", "fr"))
                                .andExpect(status().isOk())
                                .andReturn();
                final String text = getText(mvcResult);

                assertTrue(text.contains("Monter 122 mailles."));
                assertTrue(text.contains(
                                "Tricoter 53 mailles, rabattre les 16 mailles suivantes et tricoter les 53 dernières\n"
                                                +
                                                "mailles."));
                assertTrue(text.contains("Rabattre les 42 mailles restantes pour l’épaule."));
                assertTrue(text.contains("Monter 122 mailles."));
                assertTrue(text.contains("Placer un marqueur de maille après la 42e maille et avant la 80e maille."));
                assertTrue(text.contains("Reprendre sur vos aiguilles les 96 mailles qui composent le col."));
        }

        @Test
        public void testNeedleSizeElementContent() throws Exception {
                final MvcResult mvcResult = mockMvc.perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateSweater")
                                .param("needleSize", String.valueOf(4.0))
                                .param("nbStitch", String.valueOf(18))
                                .param("nbRow", String.valueOf(28))
                                .param("name", "Pattern Name")
                                .param("bodyLengthEnum", String.valueOf(BodyLengthEnum.STANDARD))
                                .param("sleeveLengthEnum", String.valueOf(SleeveLengthEnum.STANDARD))
                                .param("bodyWidthEnum", String.valueOf(BodyWidthEnum.MEDIUM))
                                .contentType(MediaType.APPLICATION_JSON)
                                .header("Accept-Language", "fr"))
                                .andExpect(status().isOk())
                                .andReturn();

                final String text = getText(mvcResult);
                assertTrue(text.contains("Aiguilles 4.0 et 3.5"), 
                        "Le détail des tailles d'aiguilles devrait être présent");
        }

        @Test
        public void testSampleSizeElementContent() throws Exception {
                final MvcResult mvcResult = mockMvc.perform(MockMvcRequestBuilders.post("/api/v1/pattern/generateSweater")
                                .param("needleSize", String.valueOf(4.0))
                                .param("nbStitch", String.valueOf(18))
                                .param("nbRow", String.valueOf(28))
                                .param("name", "Pattern Name")
                                .param("bodyLengthEnum", String.valueOf(BodyLengthEnum.STANDARD))
                                .param("sleeveLengthEnum", String.valueOf(SleeveLengthEnum.STANDARD))
                                .param("bodyWidthEnum", String.valueOf(BodyWidthEnum.MEDIUM))
                                .contentType(MediaType.APPLICATION_JSON)
                                .header("Accept-Language", "fr"))
                                .andExpect(status().isOk())
                                .andReturn();

                final String text = getText(mvcResult);
                assertTrue(text.contains("18 mailles en largeur et 28 rangs en hauteur, en jersey, avec les aiguilles 4.0 = 10 x 10 cm."), 
                        "Le détail de l'échantillon devrait être présent");
        }

}
