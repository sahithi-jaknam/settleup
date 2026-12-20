package com.example.Split.repository;

import com.example.Split.entity.ExpenseSplit;
import java.util.Collection;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ExpenseSplitRepository extends JpaRepository<ExpenseSplit, Long> {

    /** Splits of many expenses in one query (avoids N+1 when listing), with members loaded. */
    @Query("""
            select s from ExpenseSplit s
            join fetch s.member
            where s.expense.id in :expenseIds
            order by s.id
            """)
    List<ExpenseSplit> findByExpenseIds(@Param("expenseIds") Collection<Long> expenseIds);
}
