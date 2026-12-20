package com.example.Split.entity;

/** How an expense is divided between its participants. */
public enum SplitType {
    /** Evenly; leftover paise go to the first participant. */
    EQUAL,
    /** Each participant's value is an exact amount; values must add up to the total. */
    EXACT,
    /** Each participant's value is a percentage; values must add up to 100. */
    PERCENT
}
