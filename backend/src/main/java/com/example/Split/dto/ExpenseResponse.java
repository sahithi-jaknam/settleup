package com.example.Split.dto;

import com.example.Split.entity.Expense;
import com.example.Split.entity.ExpenseSplit;
import com.example.Split.entity.SplitType;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public record ExpenseResponse(
        Long id,
        Long groupId,
        String description,
        BigDecimal amount,
        Long paidById,
        String paidByName,
        SplitType splitType,
        Instant createdAt,
        List<SplitResponse> splits) {

    public static ExpenseResponse from(Expense expense, List<ExpenseSplit> splits) {
        return new ExpenseResponse(
                expense.getId(),
                expense.getGroup().getId(),
                expense.getDescription(),
                expense.getAmount(),
                expense.getPaidBy().getId(),
                expense.getPaidBy().getName(),
                expense.getSplitType(),
                expense.getCreatedAt(),
                splits.stream().map(SplitResponse::from).toList());
    }
}
