package com.example.Split.repository;

import com.example.Split.entity.Settlement;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface SettlementRepository extends JpaRepository<Settlement, Long> {

    /** Newest first, with both members loaded in the same query. */
    @Query("""
            select s from Settlement s
            join fetch s.from
            join fetch s.to
            where s.group.id = :groupId
            order by s.createdAt desc, s.id desc
            """)
    List<Settlement> findByGroupIdNewestFirst(@Param("groupId") Long groupId);

    @Query("select s.from.id as memberId, sum(s.amount) as total from Settlement s where s.group.id = :groupId group by s.from.id")
    List<MemberTotal> sumPaidByMember(@Param("groupId") Long groupId);

    @Query("select s.to.id as memberId, sum(s.amount) as total from Settlement s where s.group.id = :groupId group by s.to.id")
    List<MemberTotal> sumReceivedByMember(@Param("groupId") Long groupId);
}
