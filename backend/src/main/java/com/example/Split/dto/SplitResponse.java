package com.example.Split.dto;

import com.example.Split.entity.ExpenseSplit;
import java.math.BigDecimal;

public record SplitResponse(Long memberId, String memberName, BigDecimal share) {

    public static SplitResponse from(ExpenseSplit split) {
        return new SplitResponse(split.getMember().getId(), split.getMember().getName(), split.getShare());
    }
}
