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

public class NeckFinitionElement extends Element {
    private final double needleSize;
    private final PatternSweaterVariables param;
    private final BodyWidth bodyWidth;

    public NeckFinitionElement(final JSONObject messages, final PatternSweaterVariables param) {
        super(messages);
        this.needleSize = param.getRibNeedleSize(); 
        this.param = param;
        this.bodyWidth = new BodyWidth(92, 92, 96);
    }

    @Override
    public void add(final Document document, final PdfWriter writer) {
        final List<Element> content = new ArrayList<>();
        content.add(new SmallTitleElement(messages, messages.getString("neckline_finishes")));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("with_needles_x"), needleSize)));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("pick_up_x_stitches_for_collar"), param.ratioStitch(this.bodyWidth.get(param.getBodyWidth())))));
        content.add(new ParagraphElement(messages, messages.getString("knit_ribbing_until_neckline_measures_4_cm")));
        content.add(new ParagraphElement(messages, messages.getString("bind_off_all_stitches")));
        content.forEach( element -> element.add(document, writer));
    }
}
