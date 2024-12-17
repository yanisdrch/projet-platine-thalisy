package com.platine.woolworks.pattern.utils;

import com.platine.woolworks.pattern.BodyLengthEnum;
import java.util.EnumMap;
import java.util.Map;

public class BodyLength {

    private final Map<BodyLengthEnum, Integer> bodyLength;

    public BodyLength(final int little, final int standard, final int big){
        this.bodyLength = new EnumMap<>(BodyLengthEnum.class);
        this.bodyLength.put(BodyLengthEnum.SHORT, little);
        this.bodyLength.put(BodyLengthEnum.STANDARD, standard);
        this.bodyLength.put(BodyLengthEnum.LONG, big);
    }

    public int get(final BodyLengthEnum size){
        return this.bodyLength.get(size);
    }
}
