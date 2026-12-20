package com.example.Split.dto;

import com.example.Split.entity.Settlement;
import java.math.BigDecimal;
import java.time.Instant;

public record SettlementResponse(Long id, Long groupId, Long fromId, String fromName, Long toId, String toName,
                                 BigDecimal amount, Instant createdAt) {

    public static SettlementResponse from(Settlement s) {
        return new SettlementResponse(s.getId(), s.getGroup().getId(), s.getFrom().getId(), s.getFrom().getName(),
                s.getTo().getId(), s.getTo().getName(), s.getAmount(), s.getCreatedAt());
    }
}
