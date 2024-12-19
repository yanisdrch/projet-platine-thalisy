package com.platine.woolworks.pattern.utils;

import com.platine.woolworks.pattern.SleeveLengthEnum;
import com.platine.woolworks.pattern.SleeveLengthEnum;
import java.util.EnumMap;
import java.util.Map;

public class SleeveLength{
    private final Map<SleeveLengthEnum, Double> sleeveLength;

    public SleeveLength(final double little, final double standard, final double big){
        this.sleeveLength = new EnumMap<>(SleeveLengthEnum.class);
        this.sleeveLength.put(SleeveLengthEnum.SHORT, little);
        this.sleeveLength.put(SleeveLengthEnum.STANDARD, standard);
        this.sleeveLength.put(SleeveLengthEnum.LONG, big);
    }

    public double get(final SleeveLengthEnum size){
        return this.sleeveLength.get(size);
    }


}
