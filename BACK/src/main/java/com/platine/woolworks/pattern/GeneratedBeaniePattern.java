package com.platine.woolworks.pattern;

import com.platine.woolworks.Utils;
import com.platine.woolworks.pattern.element.BeanieElement;
import com.platine.woolworks.pattern.element.Element;
import com.platine.woolworks.pattern.element.LargeTitleElement;
import com.platine.woolworks.pattern.element.Logo;
import com.platine.woolworks.pattern.element.MediumTitleElement;
import com.platine.woolworks.pattern.element.NeedleSizeElement;
import com.platine.woolworks.pattern.element.SampleSizeElement;

import java.util.ArrayList;
import java.util.List;
import lombok.Getter;
import org.json.JSONObject;

@Getter
public class GeneratedBeaniePattern implements GeneratedPattern{

    private final List<Element> pdfContent;

    private final PatternBeanieVariables patternVariables;

    public GeneratedBeaniePattern(final PatternBeanieVariables patternVariables, final String language){
        this.patternVariables = patternVariables;
        this.pdfContent = new ArrayList<>();
        createPatternContent(Utils.addLanguage(language));
    }

    public void createPatternContent(final JSONObject messages){
        this.pdfContent.add(new Logo(patternVariables.getHeightLogo(), patternVariables.getWidthLogo()));
        this.pdfContent.add(new LargeTitleElement(messages, patternVariables.getName()));
        this.pdfContent.add(new SampleSizeElement(messages, patternVariables));
        this.pdfContent.add(new NeedleSizeElement(messages, patternVariables));
        this.pdfContent.add(new BeanieElement(messages, patternVariables));

    }
}
