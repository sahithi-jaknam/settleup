package com.example.Split.controller;

import com.example.Split.dto.AddMemberRequest;
import com.example.Split.dto.CreateGroupRequest;
import com.example.Split.dto.GroupResponse;
import com.example.Split.dto.MemberResponse;
import com.example.Split.service.GroupService;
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
@RequestMapping("/api/groups")
@RequiredArgsConstructor
public class GroupController {

    private final GroupService groupService;

    @PostMapping
    public ResponseEntity<GroupResponse> create(@Valid @RequestBody CreateGroupRequest request) {
        GroupResponse created = groupService.create(request);
        return ResponseEntity.created(URI.create("/api/groups/" + created.id())).body(created);
    }

    @GetMapping
    public List<GroupResponse> list() {
        return groupService.findAll();
    }

    @GetMapping("/{id}")
    public GroupResponse get(@PathVariable Long id) {
        return groupService.findById(id);
    }

    @PostMapping("/{id}/members")
    public ResponseEntity<MemberResponse> addMember(@PathVariable Long id, @Valid @RequestBody AddMemberRequest request) {
        MemberResponse member = groupService.addMember(id, request);
        return ResponseEntity.created(URI.create("/api/groups/" + id + "/members/" + member.id())).body(member);
    }
}
