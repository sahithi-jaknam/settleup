package com.example.Split.repository;

import com.example.Split.entity.Member;
import java.util.Collection;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MemberRepository extends JpaRepository<Member, Long> {

    List<Member> findByGroupIdOrderByIdAsc(Long groupId);

    /** Members of many groups in one query (avoids N+1 when listing groups). */
    List<Member> findByGroupIdInOrderByIdAsc(Collection<Long> groupIds);

    boolean existsByGroupIdAndNameIgnoreCase(Long groupId, String name);
}
