package com.platine.woolworks.pattern.element;

import com.lowagie.text.Document;
import com.lowagie.text.Font;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfWriter;
import org.json.JSONObject;

public class MediumTitleElement extends Element{
    Font titleFontMedium = new Font(Font.HELVETICA, 18, Font.BOLD);
    String content;

    public MediumTitleElement(final JSONObject messages, final String content){
        super(messages);
        this.content = content;
    }

    @Override
    public void add(final Document document, final PdfWriter writer) {
        final Paragraph title = new Paragraph(content, titleFontMedium);
        title.setSpacingAfter(space);
        document.add(title);
    }
}
