package com.example.Split.dto;

import java.util.List;

/** Normalises user-entered names: trims and collapses inner whitespace. */
final class Names {

    private Names() {
    }

    /** Trimmed name with single inner spaces; blank input becomes null so it reads as "required". */
    static String clean(String value) {
        if (value == null) {
            return null;
        }
        String cleaned = value.strip().replaceAll("\\s+", " ");
        return cleaned.isEmpty() ? null : cleaned;
    }

    static List<String> cleanAll(List<String> values) {
        return values == null ? List.of() : values.stream().map(Names::clean).toList();
    }
}
