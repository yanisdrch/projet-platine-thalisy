package com.platine.woolworks.pattern;

import lombok.Getter;

public class PatternSweaterVariables extends PatternVariables{

    @Getter
    private BodyLengthEnum bodyLengthEnum;

    @Getter
    private SleeveLengthEnum sleeveLength;

    @Getter
    private BodyWidthEnum bodyWidth;

    public PatternSweaterVariables(final double needleSize, final int nbStitch, final int nbRow, final float heightLogo, final float widthLogo, final String name, final BodyLengthEnum bodyLengthEnum, final SleeveLengthEnum sleeveLength, final BodyWidthEnum bodyWidth) {
        super(needleSize, nbStitch, nbRow, heightLogo, widthLogo, name, 18, 28);
        this.bodyLengthEnum = bodyLengthEnum;
        this.sleeveLength = sleeveLength;
        this.bodyWidth = bodyWidth;
    }
}
