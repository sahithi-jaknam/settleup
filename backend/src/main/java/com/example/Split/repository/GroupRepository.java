package com.example.Split.repository;

import com.example.Split.entity.Group;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GroupRepository extends JpaRepository<Group, Long> {

    /** Newest first; id breaks ties for groups created in the same instant. */
    List<Group> findAllByOrderByCreatedAtDescIdDesc();
}
