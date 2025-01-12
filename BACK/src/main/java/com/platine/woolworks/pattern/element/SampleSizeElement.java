package com.platine.woolworks.pattern.element;

import com.lowagie.text.Document;
import com.lowagie.text.pdf.PdfWriter;
import com.platine.woolworks.pattern.PatternVariables;
import java.text.MessageFormat;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONObject;

public class SampleSizeElement extends Element {

    private final PatternVariables patternVariables;

    public SampleSizeElement(final JSONObject messages, final PatternVariables patternVariables) {
        super(messages);
        this.patternVariables = patternVariables;
    }

    @Override
    public void add(final Document document, final PdfWriter writer) {
        final List<Element> content = new ArrayList<>();
        final double mainNeedleSize = patternVariables.getNeedleSize();
        final String sampleDetails = MessageFormat.format(messages.getString("sample_details"), patternVariables.getNbStitch(), patternVariables.getNbRow(), mainNeedleSize);
        content.add(new ParagraphElement(messages, sampleDetails));
        content.add(new SpaceElement(messages, little_space));
        content.forEach(element -> element.add(document, writer));
    }
}