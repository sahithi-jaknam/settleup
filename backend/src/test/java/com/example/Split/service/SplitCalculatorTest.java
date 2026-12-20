package com.example.Split.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import com.example.Split.entity.SplitType;
import com.example.Split.exception.BadRequestException;
import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;

class SplitCalculatorTest {

    private static BigDecimal bd(String v) {
        return new BigDecimal(v);
    }

    private static List<BigDecimal> bds(String... v) {
        return Arrays.stream(v).map(s -> s == null ? null : new BigDecimal(s)).toList();
    }

    private static BigDecimal sum(List<BigDecimal> values) {
        return values.stream().reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    @Nested
    @DisplayName("EQUAL")
    class Equal {

        @Test
        @DisplayName("100 split 3 ways gives the leftover paisa to the first participant")
        void remainderGoesToFirst() {
            List<BigDecimal> shares = SplitCalculator.calculate(bd("100"), SplitType.EQUAL, bds(null, null, null));
            assertThat(shares).containsExactly(bd("33.34"), bd("33.33"), bd("33.33"));
            assertThat(sum(shares)).isEqualByComparingTo("100.00");
        }

        @Test
        @DisplayName("divides evenly without a remainder and ignores the value field")
        void evenSplitIgnoresValues() {
            List<BigDecimal> shares = SplitCalculator.calculate(bd("90.00"), SplitType.EQUAL, bds("999", "1"));
            assertThat(shares).containsExactly(bd("45.00"), bd("45.00"));
        }

        @Test
        @DisplayName("1.00 split 7 ways still adds up exactly")
        void manyWays() {
            List<BigDecimal> shares = SplitCalculator.calculate(bd("1.00"), SplitType.EQUAL, bds(null, null, null, null, null, null, null));
            assertThat(shares.get(0)).isEqualByComparingTo("0.16");
            assertThat(shares.subList(1, 7)).allSatisfy(s -> assertThat(s).isEqualByComparingTo("0.14"));
            assertThat(sum(shares)).isEqualByComparingTo("1.00");
        }
    }

    @Nested
    @DisplayName("EXACT")
    class Exact {

        @Test
        @DisplayName("accepts amounts that add up to the total")
        void valid() {
            List<BigDecimal> shares = SplitCalculator.calculate(bd("100.00"), SplitType.EXACT, bds("50", "30.50", "19.50"));
            assertThat(shares).containsExactly(bd("50.00"), bd("30.50"), bd("19.50"));
        }

        @Test
        @DisplayName("rejects amounts that do not add up, with a clear message")
        void wrongTotal() {
            assertThatThrownBy(() -> SplitCalculator.calculate(bd("100"), SplitType.EXACT, bds("50", "40")))
                    .isInstanceOf(BadRequestException.class)
                    .hasMessage("Exact amounts add up to 90.00 but the expense is 100.00");
        }

        @Test
        @DisplayName("rejects a missing or zero amount")
        void zeroOrMissing() {
            assertThatThrownBy(() -> SplitCalculator.calculate(bd("100"), SplitType.EXACT, bds("100", "0")))
                    .isInstanceOf(BadRequestException.class)
                    .hasMessage("Participant 2 needs an amount greater than 0");
            assertThatThrownBy(() -> SplitCalculator.calculate(bd("100"), SplitType.EXACT, bds(null, "100")))
                    .isInstanceOf(BadRequestException.class)
                    .hasMessage("Participant 1 needs an amount greater than 0");
        }
    }

    @Nested
    @DisplayName("PERCENT")
    class Percent {

        @Test
        @DisplayName("splits by percentages that add up to 100")
        void valid() {
            List<BigDecimal> shares = SplitCalculator.calculate(bd("200"), SplitType.PERCENT, bds("50", "25", "25"));
            assertThat(shares).containsExactly(bd("100.00"), bd("50.00"), bd("50.00"));
        }

        @Test
        @DisplayName("rejects percentages that do not add up to 100")
        void notHundred() {
            assertThatThrownBy(() -> SplitCalculator.calculate(bd("100"), SplitType.PERCENT, bds("50", "40")))
                    .isInstanceOf(BadRequestException.class)
                    .hasMessage("Percentages add up to 90.00 but must add up to 100");
        }

        @Test
        @DisplayName("33.33 / 33.33 / 33.34 percent of 100 adds up exactly")
        void roundingCase() {
            List<BigDecimal> shares = SplitCalculator.calculate(bd("100"), SplitType.PERCENT, bds("33.33", "33.33", "33.34"));
            assertThat(shares).containsExactly(bd("33.33"), bd("33.33"), bd("33.34"));
            assertThat(sum(shares)).isEqualByComparingTo("100.00");
        }

        @Test
        @DisplayName("first participant absorbs the HALF_UP rounding difference")
        void firstAbsorbsDifference() {
            // 10.00 at 33.33 / 33.33 / 33.34 % = 3.333 / 3.333 / 3.334 -> 3.33 / 3.33 / 3.33 = 9.99, so +0.01 to the first
            List<BigDecimal> shares = SplitCalculator.calculate(bd("10.00"), SplitType.PERCENT, bds("33.33", "33.33", "33.34"));
            assertThat(shares).containsExactly(bd("3.34"), bd("3.33"), bd("3.33"));
            assertThat(sum(shares)).isEqualByComparingTo("10.00");
        }

        @Test
        @DisplayName("rejects a zero percentage")
        void zeroPercent() {
            assertThatThrownBy(() -> SplitCalculator.calculate(bd("100"), SplitType.PERCENT, bds("100", "0")))
                    .isInstanceOf(BadRequestException.class)
                    .hasMessage("Participant 2 needs a percentage greater than 0");
        }
    }

    @Test
    @DisplayName("every result has scale 2")
    void scaleTwo() {
        for (SplitType type : SplitType.values()) {
            List<BigDecimal> values = type == SplitType.EXACT ? bds("10", "5") : bds("60", "40");
            List<BigDecimal> shares = SplitCalculator.calculate(bd("15"), type, values);
            assertThat(shares).allSatisfy(s -> assertThat(s.scale()).isEqualTo(2));
            assertThat(sum(shares)).isEqualByComparingTo("15.00");
        }
    }
}
