package com.platine.woolworks.pattern.element.collar;

import com.lowagie.text.Document;
import com.lowagie.text.pdf.PdfWriter;
import com.platine.woolworks.pattern.PatternSweaterVariables;
import com.platine.woolworks.pattern.PatternVariables;
import com.platine.woolworks.pattern.element.ParagraphElement;
import com.platine.woolworks.pattern.element.SpaceElement;
import com.platine.woolworks.pattern.element.Element;
import com.platine.woolworks.pattern.utils.BodyWidth;
import java.text.MessageFormat;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONObject;

public class FrontRoundCollar extends Collar {
    private final PatternSweaterVariables param;
    private final BodyWidth bodyWidthKnit;
    private final BodyWidth bodyWidthBindOff;
    private final BodyWidth bodyWidthShoulderBindOff;


    public FrontRoundCollar(final JSONObject messages, final PatternSweaterVariables param) {
        super(messages);
        this.param = param;
        this.bodyWidthKnit = new BodyWidth(44, 47, 53);
        this.bodyWidthBindOff = new BodyWidth(14, 14, 16);
        this.bodyWidthShoulderBindOff = new BodyWidth(33, 36, 42);
    }

    @Override
    public void add(final Document document, final PdfWriter writer){
        final List<Element> content = new ArrayList<>();
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("knit_x_stitches_bind_off_next_y_stitches_and_knit_last_z_stitches"),param.ratioStitch(this.bodyWidthKnit.get(param.getBodyWidth())), param.ratioStitch(this.bodyWidthBindOff.get(param.getBodyWidth())), param.ratioStitch(this.bodyWidthKnit.get(param.getBodyWidth())))));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("knit_one_row_then_bind_off_next_stitches"), param.ratioStitch(5))));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("knit_one_row_then_bind_off_next_stitches"), param.ratioStitch(3))));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("knit_rows_then_bind_off_first_stitch_on_next_row"), param.ratioRow(1))));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("knit_rows_then_bind_off_first_stitch_on_next_row"), param.ratioRow(1))));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("knit_rows_then_bind_off_first_stitch_on_next_row"), param.ratioRow(3))));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("knit_rows_then_bind_off_first_stitch_on_next_row"), param.ratioRow(5))));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("knit_rows"), param.ratioRow(9))));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("bind_off_remaining_x_stitches_for_shoulder"), param.ratioStitch(this.bodyWidthShoulderBindOff.get(param.getBodyWidth())))));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("repeat_this_step_for_the_right_side_of_the_neckline_but_bind_off_immediately_stitches"), param.ratioStitch(5))));
        content.add(new SpaceElement(messages, little_space));
        content.forEach( element -> element.add(document, writer));
    }
}
