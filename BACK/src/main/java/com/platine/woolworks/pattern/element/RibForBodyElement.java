package com.platine.woolworks.pattern.element;

import com.lowagie.text.Document;
import com.lowagie.text.pdf.PdfWriter;
import com.platine.woolworks.pattern.PatternSweaterVariables;
import com.platine.woolworks.pattern.PatternVariables;
import com.platine.woolworks.pattern.utils.BodyWidth;
import java.text.MessageFormat;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONObject;

// Cote du corps

public class RibForBodyElement extends Element {

    private final double needleSize;
    private final PatternSweaterVariables param;
    private final BodyWidth bodyWidth;



    public RibForBodyElement(final JSONObject messages, final PatternSweaterVariables param) {
        super(messages);
        this.needleSize = param.getRibNeedleSize();
        this.param = param;
        this.bodyWidth = new BodyWidth(102, 108, 122);
    }

    @Override
    public void add(final Document document, final PdfWriter writer) {
        final List<Element> content = new ArrayList<>();
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("with_needles_x"), needleSize)));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("cast_on_y_stitches"), param.ratioStitch(this.bodyWidth.get(param.getBodyWidth())))));
        content.add(new ParagraphElement(messages, messages.getString("knit_in_rib")));
        content.add(new SpaceElement(messages, little_space));
        content.forEach( element -> element.add(document, writer));

    }
}


