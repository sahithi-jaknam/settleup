package com.example.Split.service;

import static org.assertj.core.api.Assertions.assertThat;

import com.example.Split.service.DebtSimplifier.Party;
import com.example.Split.service.DebtSimplifier.Payment;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;

class DebtSimplifierTest {

    private static Party p(long id, String name, String net) {
        return new Party(id, name, new BigDecimal(net));
    }

    /** Applies the payments to the balances and returns what is left per person. */
    private static Map<Long, BigDecimal> apply(List<Party> parties, List<Payment> payments) {
        Map<Long, BigDecimal> left = new HashMap<>();
        parties.forEach(x -> left.put(x.id(), x.net()));
        for (Payment pay : payments) {
            left.merge(pay.fromId(), pay.amount(), BigDecimal::add);
            left.merge(pay.toId(), pay.amount().negate(), BigDecimal::add);
        }
        return left;
    }

    @Test
    void fourPeopleNeedThreePaymentsThatZeroEveryone() {
        List<Party> parties = List.of(p(1, "A", "500"), p(2, "B", "100"), p(3, "C", "-300"), p(4, "D", "-300"));
        List<Payment> payments = DebtSimplifier.simplify(parties);

        assertThat(payments).hasSize(3);
        assertThat(payments).allSatisfy(x -> assertThat(x.amount()).isPositive());
        assertThat(apply(parties, payments).values()).allSatisfy(v -> assertThat(v).isZero());
        // Biggest debtor (C, by id on a tie) pays the biggest creditor (A) first.
        assertThat(payments.get(0)).isEqualTo(new Payment(3L, "C", 1L, "A", new BigDecimal("300.00")));
    }

    @Test
    void alreadySettledGivesNoPayments() {
        assertThat(DebtSimplifier.simplify(List.of(p(1, "A", "0"), p(2, "B", "0.00")))).isEmpty();
        assertThat(DebtSimplifier.simplify(List.of())).isEmpty();
    }

    @Test
    void neverMoreThanMembersMinusOnePayments() {
        List<Party> parties = List.of(p(1, "A", "11931.61"), p(2, "B", "-1593.87"), p(3, "C", "-2773.87"),
                p(4, "D", "-5563.87"), p(5, "E", "1000.00"), p(6, "F", "-3000.00"));
        List<Payment> payments = DebtSimplifier.simplify(parties);

        assertThat(payments.size()).isLessThanOrEqualTo(parties.size() - 1);
        assertThat(apply(parties, payments).values()).allSatisfy(v -> assertThat(v).isZero());
    }
}
