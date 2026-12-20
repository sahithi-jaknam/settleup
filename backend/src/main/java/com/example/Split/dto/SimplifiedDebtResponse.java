package com.example.Split.dto;

import java.math.BigDecimal;

/** One suggested payment that clears debts: `from` pays `to` `amount`. */
public record SimplifiedDebtResponse(Long fromId, String fromName, Long toId, String toName, BigDecimal amount) {
}
