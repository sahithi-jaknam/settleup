package com.example.Split.service;

import com.example.Split.dto.AddMemberRequest;
import com.example.Split.dto.CreateGroupRequest;
import com.example.Split.dto.GroupResponse;
import com.example.Split.dto.MemberResponse;
import com.example.Split.entity.Group;
import com.example.Split.entity.Member;
import com.example.Split.exception.BadRequestException;
import com.example.Split.exception.NotFoundException;
import com.example.Split.repository.GroupRepository;
import com.example.Split.repository.MemberRepository;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class GroupService {

    private final GroupRepository groupRepository;
    private final MemberRepository memberRepository;

    /** Creates a group plus any initial members. Duplicate member names (ignoring case) are rejected. */
    @Transactional
    public GroupResponse create(CreateGroupRequest request) {
        List<String> names = request.memberNames();
        Set<String> seen = new HashSet<>();
        for (String name : names) {
            if (!seen.add(name.toLowerCase(Locale.ROOT))) {
                throw new BadRequestException("Member name '" + name + "' is listed more than once");
            }
        }

        Group group = groupRepository.save(new Group(request.name()));
        List<Member> members = memberRepository.saveAll(
                names.stream().map(n -> new Member(group, n)).toList());
        return GroupResponse.from(group, members);
    }

    /** All groups, newest first, each with its members (two queries in total). */
    public List<GroupResponse> findAll() {
        List<Group> groups = groupRepository.findAllByOrderByCreatedAtDescIdDesc();
        if (groups.isEmpty()) {
            return List.of();
        }
        Map<Long, List<Member>> membersByGroup = memberRepository
                .findByGroupIdInOrderByIdAsc(groups.stream().map(Group::getId).toList())
                .stream()
                .collect(Collectors.groupingBy(m -> m.getGroup().getId()));
        return groups.stream()
                .map(g -> GroupResponse.from(g, membersByGroup.getOrDefault(g.getId(), List.of())))
                .toList();
    }

    public GroupResponse findById(Long groupId) {
        Group group = getGroupOrThrow(groupId);
        return GroupResponse.from(group, memberRepository.findByGroupIdOrderByIdAsc(groupId));
    }

    /** Adds a member; the name must be unique inside the group, ignoring case. */
    @Transactional
    public MemberResponse addMember(Long groupId, AddMemberRequest request) {
        Group group = getGroupOrThrow(groupId);
        if (memberRepository.existsByGroupIdAndNameIgnoreCase(groupId, request.name())) {
            throw new BadRequestException("A member named '" + request.name() + "' already exists in this group");
        }
        return MemberResponse.from(memberRepository.save(new Member(group, request.name())));
    }

    /** Shared lookup for other features (expenses, balances, settlements). */
    public Group getGroupOrThrow(Long groupId) {
        return groupRepository.findById(groupId)
                .orElseThrow(() -> new NotFoundException("Group " + groupId + " not found"));
    }
}
