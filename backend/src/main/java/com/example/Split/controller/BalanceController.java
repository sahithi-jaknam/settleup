package com.example.Split.controller;

import com.example.Split.dto.BalanceResponse;
import com.example.Split.dto.SimplifiedDebtResponse;
import com.example.Split.service.BalanceService;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/groups/{groupId}")
@RequiredArgsConstructor
public class BalanceController {

    private final BalanceService balanceService;

    @GetMapping("/balances")
    public List<BalanceResponse> balances(@PathVariable Long groupId) {
        return balanceService.balances(groupId);
    }

    @GetMapping("/simplify")
    public List<SimplifiedDebtResponse> simplify(@PathVariable Long groupId) {
        return balanceService.simplify(groupId);
    }
}
