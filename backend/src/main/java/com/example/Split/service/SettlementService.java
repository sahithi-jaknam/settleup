package com.example.Split.service;

import com.example.Split.dto.CreateSettlementRequest;
import com.example.Split.dto.SettlementResponse;
import com.example.Split.entity.Group;
import com.example.Split.entity.Member;
import com.example.Split.entity.Settlement;
import com.example.Split.exception.BadRequestException;
import com.example.Split.repository.MemberRepository;
import com.example.Split.repository.SettlementRepository;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SettlementService {

    private final GroupService groupService;
    private final BalanceService balanceService;
    private final MemberRepository memberRepository;
    private final SettlementRepository settlementRepository;

    /** Records a repayment; it may not be more than what the payer currently owes. */
    @Transactional
    public SettlementResponse create(Long groupId, CreateSettlementRequest request) {
        Group group = groupService.getGroupOrThrow(groupId);
        Map<Long, Member> members = memberRepository.findByGroupIdOrderByIdAsc(groupId).stream()
                .collect(Collectors.toMap(Member::getId, Function.identity()));
        Member from = members.get(request.fromId());
        if (from == null) {
            throw new BadRequestException("The payer (member " + request.fromId() + ") is not in this group");
        }
        Member to = members.get(request.toId());
        if (to == null) {
            throw new BadRequestException("The receiver (member " + request.toId() + ") is not in this group");
        }
        if (from.getId().equals(to.getId())) {
            throw new BadRequestException("A member cannot settle up with themselves");
        }

        BigDecimal amount = request.amount().setScale(2, RoundingMode.HALF_UP);
        BigDecimal owed = balanceService.netOf(groupId, from.getId()).negate();
        if (owed.signum() <= 0) {
            throw new BadRequestException(from.getName() + " does not owe anything");
        }
        if (amount.compareTo(owed) > 0) {
            throw new BadRequestException(from.getName() + " only owes " + owed.toPlainString());
        }
        return SettlementResponse.from(settlementRepository.save(new Settlement(group, from, to, amount)));
    }

    public List<SettlementResponse> findByGroup(Long groupId) {
        groupService.getGroupOrThrow(groupId);
        return settlementRepository.findByGroupIdNewestFirst(groupId).stream().map(SettlementResponse::from).toList();
    }
}
