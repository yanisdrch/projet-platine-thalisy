package com.platine.woolworks.pattern.element;

import com.lowagie.text.Document;
import com.lowagie.text.pdf.PdfWriter;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONObject;

public class AssemblyElement extends Element {
    public AssemblyElement(final JSONObject messages) {
        super(messages);
    }

    @Override
    public void add(final Document document, final PdfWriter writer) {
        final List<Element> content = new ArrayList<>();
        content.add(new ParagraphElement(messages, messages.getString("place_back_and_front_right_sides_together_and_sew_shoulders_to_markers_with_point_to_point_stitch")));
        content.add(new ParagraphElement(messages, messages.getString("place_sleeve_between_markers_of_back_and_front")));
        content.add(new ParagraphElement(messages, messages.getString("place_right_side_of_sleeve_on_right_side_of_body")));
        content.add(new ParagraphElement(messages, messages.getString("place_point_m_of_sleeve_on_shoulder_seam")));
        content.add(new ParagraphElement(messages, messages.getString("sew_sleeve_with_backstitch")));
        content.add(new ParagraphElement(messages, messages.getString("sew_sides_of_back_and_front_with_invisible_stitch")));
        content.add(new ParagraphElement(messages, messages.getString("sew_underarm_of_each_sleeve_in_same_way")));
        content.add(new SpaceElement(messages, little_space));
        content.forEach( element -> element.add(document, writer));
    }
}
