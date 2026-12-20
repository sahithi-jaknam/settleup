package com.example.Split.dto;

import java.util.List;

/** Normalises user-entered names: trims and collapses inner whitespace. */
final class Names {

    private Names() {
    }

    static String clean(String value) {
        return value == null ? null : value.strip().replaceAll("\\s+", " ");
    }

    static List<String> cleanAll(List<String> values) {
        return values == null ? List.of() : values.stream().map(Names::clean).toList();
    }
}
