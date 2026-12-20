package com.example.Split.service;

import com.example.Split.entity.SplitType;
import com.example.Split.exception.BadRequestException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;

/**
 * Pure money-splitting logic (no Spring, no database), so it is easy to test.
 * Every result has scale 2 and adds up EXACTLY to the expense amount.
 */
public final class SplitCalculator {

    private static final BigDecimal HUNDRED = new BigDecimal("100");
    private static final int SCALE = 2;

    private SplitCalculator() {
    }

    /**
     * @param amount the expense total, greater than 0
     * @param type   how to split
     * @param values one entry per participant, in order: exact amounts for EXACT, percentages
     *               for PERCENT; ignored (may be null) for EQUAL
     * @return each participant's share, in the same order as {@code values}
     * @throws BadRequestException when the values do not describe a valid split
     */
    public static List<BigDecimal> calculate(BigDecimal amount, SplitType type, List<BigDecimal> values) {
        if (amount == null || amount.signum() <= 0) {
            throw new BadRequestException("Amount must be greater than 0");
        }
        if (type == null) {
            throw new BadRequestException("Split type is required");
        }
        if (values == null || values.isEmpty()) {
            throw new BadRequestException("Pick at least one participant");
        }
        BigDecimal total = money(amount);
        return switch (type) {
            case EQUAL -> equal(total, values.size());
            case EXACT -> exact(total, values);
            case PERCENT -> percent(total, values);
        };
    }

    /** Base share rounded down; the leftover paise go to the first participant. */
    private static List<BigDecimal> equal(BigDecimal total, int count) {
        BigDecimal base = total.divide(BigDecimal.valueOf(count), SCALE, RoundingMode.DOWN);
        BigDecimal leftover = total.subtract(base.multiply(BigDecimal.valueOf(count)));
        List<BigDecimal> shares = new ArrayList<>(count);
        for (int i = 0; i < count; i++) {
            shares.add(i == 0 ? base.add(leftover) : base);
        }
        return shares;
    }

    /** Values are the shares themselves; they must be positive and add up to the total. */
    private static List<BigDecimal> exact(BigDecimal total, List<BigDecimal> values) {
        requirePositive(values, "an amount");
        List<BigDecimal> shares = values.stream().map(SplitCalculator::money).toList();
        BigDecimal sum = sum(shares);
        if (sum.compareTo(total) != 0) {
            throw new BadRequestException(
                    "Exact amounts add up to " + sum.toPlainString() + " but the expense is " + total.toPlainString());
        }
        return shares;
    }

    /**
     * Values are percentages adding up to exactly 100. Each share is rounded HALF_UP, then the
     * first participant absorbs the rounding difference so the shares add up to the total.
     */
    private static List<BigDecimal> percent(BigDecimal total, List<BigDecimal> values) {
        requirePositive(values, "a percentage");
        BigDecimal percentSum = sum(values);
        if (percentSum.compareTo(HUNDRED) != 0) {
            throw new BadRequestException(
                    "Percentages add up to " + money(percentSum).toPlainString() + " but must add up to 100");
        }
        List<BigDecimal> shares = new ArrayList<>(values.size());
        for (BigDecimal pct : values) {
            shares.add(total.multiply(pct).divide(HUNDRED, SCALE, RoundingMode.HALF_UP));
        }
        BigDecimal difference = total.subtract(sum(shares));
        BigDecimal first = shares.get(0).add(difference);
        if (first.signum() < 0) {
            throw new BadRequestException("The amount is too small to split by these percentages");
        }
        shares.set(0, first);
        return shares;
    }

    private static void requirePositive(List<BigDecimal> values, String what) {
        for (int i = 0; i < values.size(); i++) {
            BigDecimal v = values.get(i);
            if (v == null || v.signum() <= 0) {
                throw new BadRequestException("Participant " + (i + 1) + " needs " + what + " greater than 0");
            }
        }
    }

    private static BigDecimal sum(List<BigDecimal> values) {
        return values.stream().reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    private static BigDecimal money(BigDecimal value) {
        return value.setScale(SCALE, RoundingMode.HALF_UP);
    }
}
