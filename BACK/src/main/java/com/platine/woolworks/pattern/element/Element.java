package com.platine.woolworks.pattern.element;

import com.lowagie.text.Document;
import com.lowagie.text.pdf.PdfWriter;
import org.json.JSONObject;

/**
 * Desing pattern Commande
 */

public abstract class Element {


    // properties common to all patterns
    protected final float space = 30;
    protected final JSONObject messages;
    protected final float little_space = 10;

    protected Element(final JSONObject messages) {
        this.messages = messages;
    }

    public abstract void add(Document document, PdfWriter writer);

}
