package com.example.Split.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/** Body of POST /api/groups/{id}/members. The name is trimmed before validation. */
public record AddMemberRequest(
        @NotBlank(message = "is required")
        @Size(min = 2, max = 40, message = "must be 2 to 40 characters")
        String name) {

    public AddMemberRequest {
        name = Names.clean(name);
    }
}
