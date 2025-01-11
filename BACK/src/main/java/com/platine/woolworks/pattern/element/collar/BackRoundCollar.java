package com.platine.woolworks.pattern.element.collar;

import com.lowagie.text.Document;
import com.lowagie.text.pdf.PdfWriter;
import com.platine.woolworks.pattern.PatternSweaterVariables;
import com.platine.woolworks.pattern.PatternVariables;
import com.platine.woolworks.pattern.element.Element;
import com.platine.woolworks.pattern.element.ParagraphElement;
import com.platine.woolworks.pattern.element.SpaceElement;
import com.platine.woolworks.pattern.utils.BodyWidth;
import java.text.MessageFormat;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONObject;

public class BackRoundCollar extends Collar{
    private final PatternSweaterVariables param;
    private final BodyWidth bodyWidthAfter;
    private final BodyWidth bodyWidthBefore;


    public BackRoundCollar(final JSONObject messages, final PatternSweaterVariables param) {
        super(messages);
        this.param = param;
        this.bodyWidthAfter = new BodyWidth(33, 36, 42);
        this.bodyWidthBefore = new BodyWidth(69, 72, 80);
    }

    @Override
    public void add(final Document document, final PdfWriter writer) {
        final List<Element> content = new ArrayList<>();
        content.add(new ParagraphElement(messages, messages.getString("bind_off_all_stitches")));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("place_stitch_marker_after_x_stitch_and_before_y_stitch"), param.ratioStitch(this.bodyWidthAfter.get(param.getBodyWidth())), param.ratioStitch(this.bodyWidthBefore.get(param.getBodyWidth())))));
        content.add(new SpaceElement(messages, little_space));
        content.forEach( element -> element.add(document, writer));
    }
}
