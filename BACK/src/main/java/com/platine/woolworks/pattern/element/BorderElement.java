package com.platine.woolworks.pattern.element;

import com.lowagie.text.Document;
import com.lowagie.text.pdf.PdfContentByte;
import com.lowagie.text.pdf.PdfWriter;
import java.awt.Color;
import org.json.JSONObject;

public class BorderElement extends Element{

    final float colored_margin_width = 50;

    public BorderElement(final JSONObject messages) {
        super(messages);
    }

    @Override
    public void add(final Document document, final PdfWriter writer) {
        final PdfContentByte canvas = writer.getDirectContent();
        canvas.setColorFill(new Color(187, 143, 141));
        canvas.rectangle(0, 0, colored_margin_width, document.getPageSize().getHeight()*2);
        canvas.fill();
    }
}
