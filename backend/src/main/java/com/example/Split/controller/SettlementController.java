package com.example.Split.controller;

import com.example.Split.dto.CreateSettlementRequest;
import com.example.Split.dto.SettlementResponse;
import com.example.Split.service.SettlementService;
import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/groups/{groupId}/settlements")
@RequiredArgsConstructor
public class SettlementController {

    private final SettlementService settlementService;

    @PostMapping
    public ResponseEntity<SettlementResponse> create(@PathVariable Long groupId,
                                                     @Valid @RequestBody CreateSettlementRequest request) {
        SettlementResponse created = settlementService.create(groupId, request);
        return ResponseEntity.created(URI.create("/api/groups/" + groupId + "/settlements/" + created.id())).body(created);
    }

    @GetMapping
    public List<SettlementResponse> list(@PathVariable Long groupId) {
        return settlementService.findByGroup(groupId);
    }
}
