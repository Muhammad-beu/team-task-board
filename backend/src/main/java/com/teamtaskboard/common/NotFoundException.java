package com.teamtaskboard.common;

/** Thrown when a task or member does not exist. Turned into HTTP 404. */
public class NotFoundException extends RuntimeException {

    public NotFoundException(String message) {
        super(message);
    }
}
