package com.platine.woolworks.pattern;

import com.lowagie.text.Document;
import com.lowagie.text.pdf.PdfWriter;
import java.awt.Color;
import java.io.ByteArrayOutputStream;
import org.springframework.stereotype.Service;


@Service
public class PDF {
    static final float COLORED_MARGIN_WIDTH = 50;

    public byte[] generateWithElement(final GeneratedPattern pattern){
        final ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
        final Document document = new Document();
        final PdfWriter writer = PdfWriter.getInstance(document, byteArrayOutputStream);
        writer.setCompressionLevel(0);
        document.setMargins(PatternVariables.MARGE_DOCUMENT + COLORED_MARGIN_WIDTH, PatternVariables.MARGE_DOCUMENT, pattern.getPatternVariables().getHeightLogo(), PatternVariables.MARGE_DOCUMENT);
        document.open();
        writer.setPageEvent(new PageLayout(document, new Color(187, 143, 141), COLORED_MARGIN_WIDTH, pattern.getPatternVariables()));
        pattern.getPdfContent().forEach(element -> element.add(document, writer));
        document.close();
        return byteArrayOutputStream.toByteArray();
    }
}
