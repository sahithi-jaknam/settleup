package com.example.Split.dto;

import java.math.BigDecimal;

/** A member's balance. Positive `net`: the group owes them; negative: they owe the group. */
public record BalanceResponse(Long memberId, String name, BigDecimal paid, BigDecimal owes, BigDecimal net) {
}
