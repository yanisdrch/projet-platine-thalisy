package com.platine.woolworks.pattern;

import lombok.Getter;

public class PatternVariables {
    public static final float MARGE_DOCUMENT = 50;
    private final int nbRow;
    private final float ratioRow;

    @Getter
    private double needleSize;

    @Getter
    private double ribNeedleSize;

    @Getter
    private int nbStitch;

    @Getter
    private float heightLogo;

    @Getter
    private float widthLogo;

    @Getter
    private String name;

    @Getter
    private float ratioStitch;

    @Getter
    private BodyLengthEnum bodyLengthEnum;

    @Getter
    private SleeveLengthEnum sleeveLength;

    @Getter
    private BodyWidthEnum bodyWidth;


    public PatternVariables(final double needleSize, final int nbStitch, final int nbRow, final float heightLogo, final float widthLogo, final String name, final BodyLengthEnum bodyLengthEnum, final SleeveLengthEnum sleeveLengthEnum, final BodyWidthEnum bodyWidthEnum) {
        this.needleSize = needleSize;
        this.nbStitch = nbStitch;
        this.heightLogo = heightLogo;
        this.widthLogo = widthLogo;
        this.name = name;
        this.ratioStitch = (float) nbStitch / 18;
        this.ribNeedleSize = needleSize - 0.5;
        this.nbRow = nbRow;
        this.ratioRow = (float) nbRow / 28;
        this.bodyLengthEnum = bodyLengthEnum;
        this.sleeveLength = sleeveLengthEnum;
        this.bodyWidth = bodyWidthEnum;
    }

    public int ratioStitch(final int nbrStitchBase){
        return (int) Math.ceil(nbrStitchBase * ratioStitch);
    }

    public int ratioRow(final int nbrRow){
        return (int) Math.ceil(nbrRow * ratioRow);
    }
}
