package com.example.Split.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.math.BigDecimal;

/** Body of POST /api/groups/{id}/settlements. */
public record CreateSettlementRequest(
        @NotNull(message = "is required")
        Long fromId,

        @NotNull(message = "is required")
        Long toId,

        @NotNull(message = "is required")
        @Positive(message = "must be greater than 0")
        @Digits(integer = 8, fraction = 2, message = "must have at most 2 decimal places")
        @DecimalMax(value = "10000000.00", message = "must be at most 10,000,000")
        BigDecimal amount) {
}
