package com.example.Split.dto;

import com.example.Split.entity.Group;
import com.example.Split.entity.Member;
import java.time.Instant;
import java.util.List;

public record GroupResponse(Long id, String name, Instant createdAt, int memberCount, List<MemberResponse> members) {

    public static GroupResponse from(Group group, List<Member> members) {
        List<MemberResponse> list = members.stream().map(MemberResponse::from).toList();
        return new GroupResponse(group.getId(), group.getName(), group.getCreatedAt(), list.size(), list);
    }
}
