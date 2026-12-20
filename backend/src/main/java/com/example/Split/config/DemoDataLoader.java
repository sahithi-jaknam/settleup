package com.example.Split.config;

import com.example.Split.dto.CreateExpenseRequest;
import com.example.Split.dto.CreateGroupRequest;
import com.example.Split.dto.CreateSettlementRequest;
import com.example.Split.dto.GroupResponse;
import com.example.Split.dto.MemberResponse;
import com.example.Split.dto.ParticipantRequest;
import com.example.Split.entity.SplitType;
import com.example.Split.service.ExpenseService;
import com.example.Split.service.GroupService;
import com.example.Split.service.SettlementService;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;

/**
 * Seeds a realistic demo group through the real services (so every rule is applied).
 * Turn off with settleup.seed-demo-data=false.
 */
@Slf4j
@Component
@RequiredArgsConstructor
@ConditionalOnProperty(name = "settleup.seed-demo-data", havingValue = "true", matchIfMissing = true)
public class DemoDataLoader implements CommandLineRunner {

    private final GroupService groupService;
    private final ExpenseService expenseService;
    private final SettlementService settlementService;

    @Override
    public void run(String... args) {
        GroupResponse group = groupService.create(
                new CreateGroupRequest("Goa Trip 2026", List.of("Asha", "Rahul", "Kiran", "Zoya")));
        Map<String, Long> id = group.members().stream()
                .collect(Collectors.toMap(MemberResponse::name, MemberResponse::id));
        Long asha = id.get("Asha"), rahul = id.get("Rahul"), kiran = id.get("Kiran"), zoya = id.get("Zoya");
        List<Long> everyone = List.of(asha, rahul, kiran, zoya);

        expense(group.id(), "Beachside villa, 3 nights", "18000.00", asha, SplitType.EQUAL, everyone, null);
        expense(group.id(), "Seafood dinner at Fisherman's Wharf", "4860.00", rahul, SplitType.EXACT, everyone,
                List.of("1200.00", "1450.00", "1010.00", "1200.00"));
        expense(group.id(), "Airport cab to Calangute", "1800.00", kiran, SplitType.EQUAL, everyone, null);
        expense(group.id(), "Scooter rental, 2 days", "2400.00", zoya, SplitType.PERCENT, everyone,
                List.of("30", "30", "20", "20"));
        expense(group.id(), "Groceries for the villa", "2135.50", asha, SplitType.EQUAL, everyone, null);
        expense(group.id(), "Sunset cruise tickets", "3200.00", kiran, SplitType.PERCENT, everyone,
                List.of("25", "25", "25", "25"));

        settlementService.create(group.id(), new CreateSettlementRequest(rahul, asha, new BigDecimal("2000.00")));
        log.info("Seeded demo group '{}' (id {})", group.name(), group.id());
    }

    private void expense(Long groupId, String description, String amount, Long paidBy, SplitType type,
                         List<Long> members, List<String> values) {
        List<ParticipantRequest> participants = new java.util.ArrayList<>();
        for (int i = 0; i < members.size(); i++) {
            participants.add(new ParticipantRequest(members.get(i),
                    values == null ? null : new BigDecimal(values.get(i))));
        }
        expenseService.create(groupId,
                new CreateExpenseRequest(description, new BigDecimal(amount), paidBy, type, participants));
    }
}
