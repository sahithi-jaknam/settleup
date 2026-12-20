package com.example.Split.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import java.math.BigDecimal;
import java.math.RoundingMode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/** One participant's share of an expense. Shares of an expense always add up to its amount. */
@Entity
@Table(
        name = "expense_splits",
        uniqueConstraints = @UniqueConstraint(name = "uk_split_expense_member", columnNames = {"expense_id", "member_id"}),
        indexes = @Index(name = "idx_split_expense", columnList = "expense_id"))
@Getter
@Setter
@NoArgsConstructor
public class ExpenseSplit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "expense_id", nullable = false)
    private Expense expense;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "member_id", nullable = false)
    private Member member;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal share;

    public ExpenseSplit(Expense expense, Member member, BigDecimal share) {
        this.expense = expense;
        this.member = member;
        this.share = share.setScale(2, RoundingMode.HALF_UP);
    }
}
