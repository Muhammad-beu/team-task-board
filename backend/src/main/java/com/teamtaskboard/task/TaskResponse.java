package com.teamtaskboard.task;

import java.time.Instant;

/** What the API sends for a task. */
public record TaskResponse(
        Long id,
        String title,
        String description,
        String memberId,
        TaskStatus status,
        Instant createdAt,
        Instant updatedAt) {

    public static TaskResponse from(Task task) {
        return new TaskResponse(
                task.getId(),
                task.getTitle(),
                task.getDescription(),
                task.getMember().getId(),
                task.getStatus(),
                task.getCreatedAt(),
                task.getUpdatedAt());
    }
}
