package com.platine.woolworks.pattern.element.sleeve;

import com.lowagie.text.Document;
import com.lowagie.text.pdf.PdfWriter;
import com.platine.woolworks.pattern.element.Element;
import com.platine.woolworks.pattern.element.ParagraphElement;
import com.platine.woolworks.pattern.element.SpaceElement;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONObject;

public class ShoulderElement extends Sleeve{
    public ShoulderElement(final JSONObject messages) {
        super(messages);
    }

    @Override
    public void add(final Document document, final PdfWriter writer) {
        final List<Element> content = new ArrayList<>();
        content.add(new ParagraphElement(messages, messages.getString("bind_off_all_stitches")));
        content.add(new ParagraphElement(messages, messages.getString("mark_center_of_sleeve_and_place_stitch_marker")));
        content.add(new ParagraphElement(messages, messages.getString("knit_second_sleeve_in_same_way")));
        content.add(new SpaceElement(messages, little_space));
        content.forEach( element -> element.add(document, writer));
    }
}
