package com.platine.woolworks.pattern.element.sleeve;

import com.lowagie.text.Document;
import com.lowagie.text.pdf.PdfWriter;
import com.platine.woolworks.pattern.PatternSweaterVariables;
import com.platine.woolworks.pattern.PatternVariables;
import com.platine.woolworks.pattern.SleeveLengthEnum;
import com.platine.woolworks.pattern.element.Element;
import com.platine.woolworks.pattern.element.ParagraphElement;
import com.platine.woolworks.pattern.element.SpaceElement;
import com.platine.woolworks.pattern.utils.SleeveLength;
import java.text.MessageFormat;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONObject;

public class RibSleeveElement extends Sleeve {

    private final PatternSweaterVariables param;
    private double needleSize;
    private final SleeveLength sleeveLength;

    public RibSleeveElement(final JSONObject messages, final PatternSweaterVariables param) {
        super(messages);
        this.needleSize = param.getRibNeedleSize(); 
        this.param = param;
        this.sleeveLength = new SleeveLength(66, 70, 76);
    }

    @Override
    public void add(final Document document, final PdfWriter writer) {
        final List<Element> content = new ArrayList<>();
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("with_needles_x"), needleSize)));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("cast_on_y_stitches"), param.ratioStitch((int) sleeveLength.get(param.getSleeveLength())))));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("knit_in_rib_until_piece_measures_x_cm"), 4)));
        content.add(new SpaceElement(messages, little_space));
        content.forEach( element -> element.add(document, writer));
    }
}
