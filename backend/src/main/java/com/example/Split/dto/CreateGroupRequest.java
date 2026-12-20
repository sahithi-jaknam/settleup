package com.example.Split.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.List;

/**
 * Body of POST /api/groups. Names are trimmed before validation.
 * memberNames is optional; when given, each entry follows the same name rules.
 */
public record CreateGroupRequest(
        @NotBlank(message = "is required")
        @Size(min = 2, max = 40, message = "must be 2 to 40 characters")
        String name,

        @Valid
        @Size(max = 50, message = "can list at most 50 members")
        List<@NotBlank(message = "must not be blank")
             @Size(min = 2, max = 40, message = "must be 2 to 40 characters") String> memberNames) {

    public CreateGroupRequest {
        name = Names.clean(name);
        memberNames = Names.cleanAll(memberNames);
    }
}
