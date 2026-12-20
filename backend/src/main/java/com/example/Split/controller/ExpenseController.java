package com.example.Split.controller;

import com.example.Split.dto.CreateExpenseRequest;
import com.example.Split.dto.ExpenseResponse;
import com.example.Split.service.ExpenseService;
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
@RequestMapping("/api/groups/{groupId}/expenses")
@RequiredArgsConstructor
public class ExpenseController {

    private final ExpenseService expenseService;

    @PostMapping
    public ResponseEntity<ExpenseResponse> create(@PathVariable Long groupId,
                                                  @Valid @RequestBody CreateExpenseRequest request) {
        ExpenseResponse created = expenseService.create(groupId, request);
        return ResponseEntity.created(URI.create("/api/groups/" + groupId + "/expenses/" + created.id())).body(created);
    }

    @GetMapping
    public List<ExpenseResponse> list(@PathVariable Long groupId) {
        return expenseService.findByGroup(groupId);
    }
}
