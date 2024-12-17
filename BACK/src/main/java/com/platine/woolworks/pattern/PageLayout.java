package com.platine.woolworks.pattern;

import com.lowagie.text.Document;
import com.lowagie.text.pdf.PdfContentByte;
import com.lowagie.text.pdf.PdfWriter;
import com.platine.woolworks.pattern.element.Logo;
import java.awt.Color;

/**
 * Class which allow to add border automatically on each page
 */
public class PageLayout extends com.lowagie.text.pdf.PdfPageEventHelper {
    private Color rectangleColor;
    private float coloredMarginWidth;
    private boolean isFirstPage = true;
    private final Document document;
    private final PatternVariables patternVariables;
    final float marge_document = 50;
    final float littleHeightLogo;

    final Logo littleLogo;

    public PageLayout(final Document document, final Color rectangleColor, final float coloredMarginWidth, final PatternVariables patternVariables) {
        this.rectangleColor = rectangleColor;
        this.coloredMarginWidth = coloredMarginWidth;
        this.patternVariables = patternVariables;
        this.document = document;
        this.littleHeightLogo = (float) (patternVariables.getHeightLogo()/1.5);
        this.littleLogo = new Logo(littleHeightLogo, (float) (patternVariables.getWidthLogo()/1.5)) ;
    }

    @Override
    public void onStartPage(final PdfWriter writer, final Document document) {
        addLogo(document);
    }

    @Override
    public void onEndPage(final PdfWriter writer, final Document document) {
        addBorder(writer, document);
        margin();
    }

    public void addLogo(final Document document){
        littleLogo.add(document, null);
    }



    public void addBorder(final PdfWriter writer, final Document document){
        final PdfContentByte canvas = writer.getDirectContent();
        canvas.setColorFill(rectangleColor);
        canvas.rectangle(0, 0, coloredMarginWidth, document.getPageSize().getHeight());
        canvas.fill();
    }

    public void margin(){
        document.setMargins(PatternVariables.MARGE_DOCUMENT +  coloredMarginWidth, PatternVariables.MARGE_DOCUMENT, littleHeightLogo, PatternVariables.MARGE_DOCUMENT);
    }
}
