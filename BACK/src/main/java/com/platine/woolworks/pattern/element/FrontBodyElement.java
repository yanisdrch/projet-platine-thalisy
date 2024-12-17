package com.platine.woolworks.pattern.element;

import com.lowagie.text.Document;
import com.lowagie.text.pdf.PdfWriter;
import com.platine.woolworks.pattern.PatternVariables;
import java.text.MessageFormat;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONObject;

public class FrontBodyElement extends Element {

    private final double needleSize;

    public FrontBodyElement(final JSONObject messages, final PatternVariables param){
        super(messages);
        this.needleSize = param.getNeedleSize();
    }

    @Override
    public void add(final Document document, final PdfWriter writer) {
        final List<Element> content = new ArrayList<>();
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("with_needles_x"), needleSize)));
        content.add(new ParagraphElement(messages, messages.getString("knit_in_stockinette")));
        content.add(new ParagraphElement(messages, messages.getString("place_a_stitch_marker")));
        content.add(new SpaceElement(messages, little_space));
        content.forEach( element -> element.add(document, writer));
    }
}
