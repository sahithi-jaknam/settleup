package com.example.Split.dto;

import com.example.Split.entity.SplitType;
import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.util.List;

/** Body of POST /api/groups/{id}/expenses. The description is trimmed before validation. */
public record CreateExpenseRequest(
        @NotBlank(message = "is required")
        @Size(min = 2, max = 80, message = "must be 2 to 80 characters")
        String description,

        @NotNull(message = "is required")
        @Positive(message = "must be greater than 0")
        @Digits(integer = 8, fraction = 2, message = "must have at most 2 decimal places")
        @DecimalMax(value = "10000000.00", message = "must be at most 10,000,000")
        BigDecimal amount,

        @NotNull(message = "is required")
        Long paidById,

        @NotNull(message = "is required (EQUAL, EXACT or PERCENT)")
        SplitType splitType,

        @NotEmpty(message = "must include at least one member")
        @Size(max = 50, message = "can include at most 50 members")
        List<@NotNull(message = "must not be null") @Valid ParticipantRequest> participants) {

    public CreateExpenseRequest {
        description = Names.clean(description);
    }
}
