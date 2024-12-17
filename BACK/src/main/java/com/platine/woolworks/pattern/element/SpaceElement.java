package com.platine.woolworks.pattern.element;

import com.lowagie.text.Document;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfWriter;
import org.json.JSONObject;

public class SpaceElement extends Element{

    private float space;

    public SpaceElement(final JSONObject messages, final float space){
        super(messages);
        this.space = space;
    }

    @Override
    public void add(final Document document, final PdfWriter writer) {
        final Paragraph title = new Paragraph();
        title.setSpacingAfter(space);
        document.add(title);
    }
}
