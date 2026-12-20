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
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/** A person inside a group. Just a name: there are no user accounts. */
@Entity
@Table(
        name = "members",
        uniqueConstraints = @UniqueConstraint(name = "uk_member_group_name", columnNames = {"group_id", "name"}),
        indexes = @Index(name = "idx_member_group", columnList = "group_id"))
@Getter
@Setter
@NoArgsConstructor
public class Member {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "group_id", nullable = false)
    private Group group;

    @Column(nullable = false, length = 40)
    private String name;

    public Member(Group group, String name) {
        this.group = group;
        this.name = name;
    }
}
