package com.platine.woolworks.pattern.element.collar;

import com.lowagie.text.Document;
import com.lowagie.text.pdf.PdfWriter;
import com.platine.woolworks.pattern.element.Element;
import org.json.JSONObject;

public abstract class Collar extends Element{
    public Collar(final JSONObject messages) {
        super(messages);
    }

    public abstract void add(final Document document, final PdfWriter writer);
}
