package com.platine.woolworks.pattern.element.armHole;

import com.lowagie.text.Document;
import com.lowagie.text.pdf.PdfWriter;
import com.platine.woolworks.pattern.element.Element;
import org.json.JSONObject;

public abstract class ArmHole extends Element {

    public ArmHole(final JSONObject messages) {
        super(messages);
    }

    @Override
    public abstract void add(final Document document, final PdfWriter writer);
}
