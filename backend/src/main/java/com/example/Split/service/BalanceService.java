package com.example.Split.service;

import com.example.Split.dto.BalanceResponse;
import com.example.Split.dto.SimplifiedDebtResponse;
import com.example.Split.entity.Member;
import com.example.Split.repository.ExpenseRepository;
import com.example.Split.repository.ExpenseSplitRepository;
import com.example.Split.repository.MemberRepository;
import com.example.Split.repository.MemberTotal;
import com.example.Split.repository.SettlementRepository;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Balances are never stored: they are calculated from expenses, splits and settlements
 * with four grouped sum queries, whatever the number of members.
 */
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class BalanceService {

    private final GroupService groupService;
    private final MemberRepository memberRepository;
    private final ExpenseRepository expenseRepository;
    private final ExpenseSplitRepository expenseSplitRepository;
    private final SettlementRepository settlementRepository;

    /** net = paid - owes + settlements paid - settlements received; the nets add up to 0. */
    public List<BalanceResponse> balances(Long groupId) {
        groupService.getGroupOrThrow(groupId);
        List<Member> members = memberRepository.findByGroupIdOrderByIdAsc(groupId);
        Map<Long, BigDecimal> paid = toMap(expenseRepository.sumPaidByMember(groupId));
        Map<Long, BigDecimal> owes = toMap(expenseSplitRepository.sumSharesByMember(groupId));
        Map<Long, BigDecimal> settledOut = toMap(settlementRepository.sumPaidByMember(groupId));
        Map<Long, BigDecimal> settledIn = toMap(settlementRepository.sumReceivedByMember(groupId));

        return members.stream().map(m -> {
            BigDecimal p = get(paid, m);
            BigDecimal o = get(owes, m);
            BigDecimal net = p.subtract(o).add(get(settledOut, m)).subtract(get(settledIn, m))
                    .setScale(2, RoundingMode.HALF_UP);
            return new BalanceResponse(m.getId(), m.getName(), p, o, net);
        }).toList();
    }

    /** The fewest-payments plan that brings every balance to zero. */
    public List<SimplifiedDebtResponse> simplify(Long groupId) {
        List<DebtSimplifier.Party> parties = balances(groupId).stream()
                .map(b -> new DebtSimplifier.Party(b.memberId(), b.name(), b.net()))
                .toList();
        return DebtSimplifier.simplify(parties).stream()
                .map(p -> new SimplifiedDebtResponse(p.fromId(), p.fromName(), p.toId(), p.toName(), p.amount()))
                .toList();
    }

    /** One member's current net balance (used to stop over-settling). */
    public BigDecimal netOf(Long groupId, Long memberId) {
        return balances(groupId).stream()
                .filter(b -> b.memberId().equals(memberId))
                .map(BalanceResponse::net)
                .findFirst()
                .orElse(BigDecimal.ZERO.setScale(2));
    }

    private static Map<Long, BigDecimal> toMap(List<MemberTotal> rows) {
        return rows.stream().collect(Collectors.toMap(MemberTotal::getMemberId, MemberTotal::getTotal));
    }

    private static BigDecimal get(Map<Long, BigDecimal> totals, Member m) {
        return totals.getOrDefault(m.getId(), BigDecimal.ZERO).setScale(2, RoundingMode.HALF_UP);
    }
}
