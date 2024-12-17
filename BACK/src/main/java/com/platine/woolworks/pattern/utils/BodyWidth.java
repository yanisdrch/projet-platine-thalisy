package com.platine.woolworks.pattern.utils;

import com.platine.woolworks.pattern.BodyWidthEnum;
import java.util.EnumMap;
import java.util.Map;

public class BodyWidth {

    private final Map<BodyWidthEnum, Integer> bodyWidth;
    
    public BodyWidth(final int small, final int medium, final int large){
        this.bodyWidth = new EnumMap<>(BodyWidthEnum.class);
        this.bodyWidth.put(BodyWidthEnum.SMALL, small);
        this.bodyWidth.put(BodyWidthEnum.MEDIUM, medium);
        this.bodyWidth.put(BodyWidthEnum.LARGE, large);
    }
    
    public int get(final BodyWidthEnum size){
        return this.bodyWidth.get(size);
    }
}
