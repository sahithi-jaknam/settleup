package com.example.Split.service;

import com.example.Split.dto.CreateExpenseRequest;
import com.example.Split.dto.ExpenseResponse;
import com.example.Split.dto.ParticipantRequest;
import com.example.Split.entity.Expense;
import com.example.Split.entity.ExpenseSplit;
import com.example.Split.entity.Group;
import com.example.Split.entity.Member;
import com.example.Split.exception.BadRequestException;
import com.example.Split.repository.ExpenseRepository;
import com.example.Split.repository.ExpenseSplitRepository;
import com.example.Split.repository.MemberRepository;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ExpenseService {

    private final GroupService groupService;
    private final MemberRepository memberRepository;
    private final ExpenseRepository expenseRepository;
    private final ExpenseSplitRepository expenseSplitRepository;

    /** Validates payer and participants against the group, splits the amount and saves everything. */
    @Transactional
    public ExpenseResponse create(Long groupId, CreateExpenseRequest request) {
        Group group = groupService.getGroupOrThrow(groupId);
        Map<Long, Member> members = memberRepository.findByGroupIdOrderByIdAsc(groupId).stream()
                .collect(Collectors.toMap(Member::getId, Function.identity()));

        Member payer = members.get(request.paidById());
        if (payer == null) {
            throw new BadRequestException("The payer (member " + request.paidById() + ") is not in this group");
        }

        List<Member> participants = new ArrayList<>();
        List<BigDecimal> values = new ArrayList<>();
        Set<Long> seen = new HashSet<>();
        for (ParticipantRequest p : request.participants()) {
            Member member = members.get(p.memberId());
            if (member == null) {
                throw new BadRequestException("Participant (member " + p.memberId() + ") is not in this group");
            }
            if (!seen.add(member.getId())) {
                throw new BadRequestException(member.getName() + " is listed more than once");
            }
            participants.add(member);
            values.add(p.value());
        }

        BigDecimal amount = request.amount().setScale(2, RoundingMode.HALF_UP);
        List<BigDecimal> shares = SplitCalculator.calculate(amount, request.splitType(), values);

        Expense expense = expenseRepository.save(
                new Expense(group, request.description(), amount, payer, request.splitType()));
        List<ExpenseSplit> splits = new ArrayList<>(participants.size());
        for (int i = 0; i < participants.size(); i++) {
            splits.add(new ExpenseSplit(expense, participants.get(i), shares.get(i)));
        }
        return ExpenseResponse.from(expense, expenseSplitRepository.saveAll(splits));
    }

    /** All expenses of a group, newest first, each with its splits (two queries in total). */
    public List<ExpenseResponse> findByGroup(Long groupId) {
        groupService.getGroupOrThrow(groupId);
        List<Expense> expenses = expenseRepository.findByGroupIdNewestFirst(groupId);
        if (expenses.isEmpty()) {
            return List.of();
        }
        Map<Long, List<ExpenseSplit>> splitsByExpense = expenseSplitRepository
                .findByExpenseIds(expenses.stream().map(Expense::getId).toList())
                .stream()
                .collect(Collectors.groupingBy(s -> s.getExpense().getId()));
        return expenses.stream()
                .map(e -> ExpenseResponse.from(e, splitsByExpense.getOrDefault(e.getId(), List.of())))
                .toList();
    }
}
