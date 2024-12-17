package com.platine.woolworks.pattern.element.sleeve;

import com.lowagie.text.Document;
import com.lowagie.text.pdf.PdfWriter;
import com.platine.woolworks.pattern.element.Element;
import org.json.JSONObject;

public abstract class Sleeve extends Element {
    protected Sleeve(final JSONObject messages) {
        super(messages);
    }

    public abstract void add(final Document document, final PdfWriter writer);

}
