package com.example.Split.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.PriorityQueue;

/**
 * Turns net balances into a short list of payments. Greedy: the biggest debtor pays the
 * biggest creditor the smaller of the two amounts, until everyone is at zero. Each step
 * zeroes at least one person, so there are at most n - 1 payments. Pure Java, no Spring.
 */
public final class DebtSimplifier {

    /** A member's net balance: positive is owed money, negative owes money. */
    public record Party(Long id, String name, BigDecimal net) {
    }

    public record Payment(Long fromId, String fromName, Long toId, String toName, BigDecimal amount) {
    }

    private static final class Open {
        final Party party;
        BigDecimal left;

        Open(Party party, BigDecimal left) {
            this.party = party;
            this.left = left;
        }
    }

    private DebtSimplifier() {
    }

    public static List<Payment> simplify(List<Party> parties) {
        // Biggest amount first; ties broken by id so the result is stable.
        Comparator<Open> biggestFirst = Comparator.<Open, BigDecimal>comparing(o -> o.left).reversed()
                .thenComparing(o -> o.party.id());
        PriorityQueue<Open> creditors = new PriorityQueue<>(biggestFirst);
        PriorityQueue<Open> debtors = new PriorityQueue<>(biggestFirst);
        for (Party p : parties) {
            BigDecimal net = p.net().setScale(2, RoundingMode.HALF_UP);
            if (net.signum() > 0) {
                creditors.add(new Open(p, net));
            } else if (net.signum() < 0) {
                debtors.add(new Open(p, net.negate()));
            }
        }

        List<Payment> payments = new ArrayList<>();
        while (!creditors.isEmpty() && !debtors.isEmpty()) {
            Open debtor = debtors.poll();
            Open creditor = creditors.poll();
            BigDecimal amount = debtor.left.min(creditor.left);
            payments.add(new Payment(debtor.party.id(), debtor.party.name(),
                    creditor.party.id(), creditor.party.name(), amount));
            debtor.left = debtor.left.subtract(amount);
            creditor.left = creditor.left.subtract(amount);
            if (debtor.left.signum() > 0) {
                debtors.add(debtor);
            }
            if (creditor.left.signum() > 0) {
                creditors.add(creditor);
            }
        }
        return payments;
    }
}
