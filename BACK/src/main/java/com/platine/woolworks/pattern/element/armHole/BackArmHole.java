package com.platine.woolworks.pattern.element.armHole;

import com.lowagie.text.Document;
import com.lowagie.text.pdf.PdfWriter;
import com.platine.woolworks.pattern.PatternSweaterVariables;
import com.platine.woolworks.pattern.PatternVariables;
import com.platine.woolworks.pattern.element.Element;
import com.platine.woolworks.pattern.element.ParagraphElement;
import com.platine.woolworks.pattern.element.SpaceElement;
import com.platine.woolworks.pattern.utils.BodyLength;
import java.text.MessageFormat;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONObject;

public class BackArmHole extends ArmHole{
    private final BodyLength bodyLength;
    final PatternSweaterVariables param;

    public BackArmHole(final JSONObject messages, final PatternSweaterVariables param) {
        super(messages);
        this.param = param;
        this.bodyLength = new BodyLength(56,57,59);
    }

    @Override
    public void add(final Document document, final PdfWriter writer) {
        final List<Element> content = new ArrayList<>();
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("continue_knitting_in_stockinette_until_piece_measures_x_cm"), this.bodyLength.get(param.getBodyLengthEnum()))));
        content.add(new SpaceElement(messages, little_space));
        content.forEach( element -> element.add(document, writer));
    }
}
