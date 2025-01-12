package com.platine.woolworks.pattern;

import java.util.ArrayList;
import java.util.List;

import org.json.JSONObject;

import com.platine.woolworks.Utils;
import com.platine.woolworks.pattern.element.AssemblyElement;
import com.platine.woolworks.pattern.element.Element;
import com.platine.woolworks.pattern.element.FrontBodyElement;
import com.platine.woolworks.pattern.element.LargeTitleElement;
import com.platine.woolworks.pattern.element.Logo;
import com.platine.woolworks.pattern.element.MediumTitleElement;
import com.platine.woolworks.pattern.element.NeckFinitionElement;
import com.platine.woolworks.pattern.element.NeedleSizeElement;
import com.platine.woolworks.pattern.element.RibForBodyElement;
import com.platine.woolworks.pattern.element.SampleSizeElement;
import com.platine.woolworks.pattern.element.SmallTitleElement;
import com.platine.woolworks.pattern.element.armHole.BackArmHole;
import com.platine.woolworks.pattern.element.armHole.FrontArmHoleElement;
import com.platine.woolworks.pattern.element.collar.BackRoundCollar;
import com.platine.woolworks.pattern.element.collar.FrontRoundCollar;
import com.platine.woolworks.pattern.element.sleeve.RibSleeveElement;
import com.platine.woolworks.pattern.element.sleeve.ShoulderElement;
import com.platine.woolworks.pattern.element.sleeve.SleeveElement;

import lombok.Getter;

@Getter
public class GeneratedSweaterPattern implements GeneratedPattern{

    private final List<Element> pdfContent;

    private final PatternSweaterVariables patternVariables;

    public GeneratedSweaterPattern(final PatternSweaterVariables patternVariables, final String language){
        this.patternVariables = patternVariables;
        this.pdfContent = new ArrayList<>();
        createPatternContent(Utils.addLanguage(language));
    }
    
    public void createPatternContent(final JSONObject messages){
        this.pdfContent.add(new Logo(patternVariables.getHeightLogo(), patternVariables.getWidthLogo()));
        this.pdfContent.add(new LargeTitleElement(messages, patternVariables.getName()));
        this.pdfContent.add(new SampleSizeElement(messages, patternVariables)); 
        this.pdfContent.add(new NeedleSizeElement(messages, patternVariables));
        this.pdfContent.add(new MediumTitleElement(messages, messages.getString("explication")));
        this.pdfContent.add(new SmallTitleElement(messages, messages.getString("in_front_of")));
        this.pdfContent.add(new RibForBodyElement(messages, patternVariables));
        this.pdfContent.add(new FrontBodyElement(messages, patternVariables));
        this.pdfContent.add(new FrontArmHoleElement(messages, patternVariables));
        this.pdfContent.add(new FrontRoundCollar(messages, patternVariables));
        this.pdfContent.add(new SmallTitleElement(messages, messages.getString("back")));
        this.pdfContent.add(new RibForBodyElement(messages, patternVariables));
        this.pdfContent.add(new FrontBodyElement(messages, patternVariables));
        this.pdfContent.add(new BackArmHole(messages, patternVariables));
        this.pdfContent.add(new BackRoundCollar(messages, patternVariables));
        this.pdfContent.add(new SmallTitleElement(messages, messages.getString("sleeve")));
        this.pdfContent.add(new RibSleeveElement(messages, patternVariables));
        this.pdfContent.add(new SleeveElement(messages, patternVariables));
        this.pdfContent.add(new ShoulderElement(messages));
        this.pdfContent.add(new SmallTitleElement(messages, messages.getString("finishing_stage")));
        this.pdfContent.add(new AssemblyElement(messages));
        this.pdfContent.add(new NeckFinitionElement(messages, patternVariables));
    }
}