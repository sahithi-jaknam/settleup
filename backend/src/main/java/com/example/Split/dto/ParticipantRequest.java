package com.example.Split.dto;

import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

/**
 * One participant of an expense. `value` is the exact amount for EXACT, the percentage for
 * PERCENT, and ignored for EQUAL (so it may be omitted there).
 */
public record ParticipantRequest(
        @NotNull(message = "is required")
        Long memberId,

        @Digits(integer = 8, fraction = 2, message = "must have at most 2 decimal places")
        BigDecimal value) {
}
