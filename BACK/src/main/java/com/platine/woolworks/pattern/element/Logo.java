package com.platine.woolworks.pattern.element;

import java.io.IOException;

import com.lowagie.text.Document;
import com.lowagie.text.Image;
import com.lowagie.text.pdf.PdfWriter;

public class Logo extends Element{

    final float widthLogo;
    final float heightLogo;
    float coloredMarginWidth;

    public Logo(final float heightLogo, final float widthLogo) {
        super(null);
        this.heightLogo = heightLogo;
        this.widthLogo = widthLogo;
    }

    public void add(final Document document, final PdfWriter writer) {
        Image logo = null;
        try {
            logo = Image.getInstance("../FRONT/woolWorks/src/assets/image/logo/logo_with_name.png");
        } catch (final IOException e) {
            throw new RuntimeException(e);
        }
        logo.setAbsolutePosition(centre_x(document, widthLogo-50), document.getPageSize().getHeight() - heightLogo);
        logo.scaleToFit(widthLogo, heightLogo);
        document.add(logo);

    }

    public float centre_x(final Document document, final double width){
        final float width_page = document.getPageSize().getWidth() - coloredMarginWidth;
        return (float) ((width_page/2) - (width/2));
    }
}
