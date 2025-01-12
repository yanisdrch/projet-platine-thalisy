package com.platine.woolworks.pattern.element;

import com.lowagie.text.Document;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfWriter;
import org.json.JSONObject;

public class ParagraphElement extends Element{

    private String content;

    public ParagraphElement(final JSONObject messages, final String content){
        super(messages);
        this.content = content;
    }

    @Override
    public void add(final Document document, final PdfWriter writer) {
        final Paragraph texte = new Paragraph(content);
        texte.setSpacingAfter(space);
        document.add(texte);
    }
}
