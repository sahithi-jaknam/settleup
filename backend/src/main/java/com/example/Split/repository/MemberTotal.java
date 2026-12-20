package com.example.Split.repository;

import java.math.BigDecimal;

/** One row of a grouped sum query: a member and the total of some money column. */
public interface MemberTotal {
    Long getMemberId();

    BigDecimal getTotal();
}
