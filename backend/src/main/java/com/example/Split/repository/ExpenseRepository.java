package com.example.Split.repository;

import com.example.Split.entity.Expense;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    /** Newest first, with the payer loaded in the same query. */
    @Query("""
            select e from Expense e
            join fetch e.paidBy
            where e.group.id = :groupId
            order by e.createdAt desc, e.id desc
            """)
    List<Expense> findByGroupIdNewestFirst(@Param("groupId") Long groupId);

    /** Total each member paid for expenses in the group. */
    @Query("select e.paidBy.id as memberId, sum(e.amount) as total from Expense e where e.group.id = :groupId group by e.paidBy.id")
    List<MemberTotal> sumPaidByMember(@Param("groupId") Long groupId);
}
