package com.platine.woolworks.pattern.element.sleeve;

import com.lowagie.text.Document;
import com.lowagie.text.pdf.PdfWriter;
import com.platine.woolworks.pattern.PatternSweaterVariables;
import com.platine.woolworks.pattern.PatternVariables;
import com.platine.woolworks.pattern.element.Element;
import com.platine.woolworks.pattern.element.ParagraphElement;
import com.platine.woolworks.pattern.element.SpaceElement;
import com.platine.woolworks.pattern.utils.SleeveLength;
import java.text.MessageFormat;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONObject;

public class SleeveElement extends Sleeve {

    private final double needleSize;
    private SleeveLength sleeveLength;
    final PatternSweaterVariables param;

    public SleeveElement(final JSONObject messages, final PatternSweaterVariables param) {
        super(messages);
        this.needleSize = param.getNeedleSize();
        this.param = param;
        this.sleeveLength = new SleeveLength(45, 44.5, 42.5);
    }

    @Override
    public void add(final Document document, final PdfWriter writer) {
        final List<Element> content = new ArrayList<>();
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("with_needles_x"), needleSize)));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("continue_in_stockinette_increasing_one_stitch_at_start_and_end_every_y_cm"), Math.ceil(sleeveLength.get(param.getSleeveLength())/6))));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("continue_knitting_until_piece_reaches_x_cm_height"), sleeveLength.get(param.getSleeveLength()))));
        content.add(new SpaceElement(messages, little_space));
        content.forEach( element -> element.add(document, writer));
    }
}
