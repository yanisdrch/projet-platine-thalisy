package com.platine.woolworks.pattern.element;

import com.lowagie.text.Document;
import com.lowagie.text.Font;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfWriter;
import org.json.JSONObject;

public class LargeTitleElement extends Element{

    Font titleFontLarge = new Font(Font.HELVETICA, 24, Font.BOLD);
    String content;


    public LargeTitleElement(final JSONObject messages, final String content){
        super(messages);
        this.content = content;
    }

    @Override
    public void add(final Document document, final PdfWriter writer) {
        final Paragraph title = new Paragraph(content, titleFontLarge);
        title.setAlignment(Paragraph.ALIGN_CENTER);
        title.setSpacingAfter(space);
        document.add(title);
    }
}
