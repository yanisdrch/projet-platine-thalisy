package com.platine.woolworks.pattern.element;

import com.lowagie.text.Document;
import com.lowagie.text.pdf.PdfWriter;
import com.platine.woolworks.pattern.PatternBeanieVariables;
import com.platine.woolworks.pattern.element.Element;
import java.text.MessageFormat;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONObject;

public class BeanieElement extends Element {
    public BeanieElement(final JSONObject messages, final PatternBeanieVariables patternVariables) {
        super(messages);
    }

    @Override
    public void add(final Document document, final PdfWriter writer) {
        final List<Element> content = new ArrayList<>();
        content.add(new MediumTitleElement(messages, messages.getString("explication")));
        content.add(new ParagraphElement(messages, messages.getString("Beanie_introduction")));
        content.add(new MediumTitleElement(messages, messages.getString("Beanie")));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("beanie_edge_1"), 104, 19)));
        content.add(new ParagraphElement(messages, messages.getString("beanie_edge_2")));
        content.add(new ParagraphElement(messages, messages.getString("beanie_edge_3")));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("beanie_normal"), 13)));
        content.add(new MediumTitleElement(messages, messages.getString("diminutions")));
        content.add(new ParagraphElement(messages, MessageFormat.format(messages.getString("diminutions_beanie_explication"), 26)));
        content.forEach( element -> element.add(document, writer));
    }
}
