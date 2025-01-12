package com.platine.woolworks.pattern;

import com.platine.woolworks.pattern.element.Element;
import java.util.List;
import org.json.JSONObject;

public interface GeneratedPattern {

    public void createPatternContent(final JSONObject messages);

    public PatternVariables getPatternVariables();

    public List<Element> getPdfContent();
}
