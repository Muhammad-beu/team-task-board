package com.teamtaskboard.task;

import jakarta.validation.constraints.NotNull;

/** Body for moving a task to another column. */
public record MoveTaskRequest(@NotNull(message = "Pick a column.") TaskStatus status) {
}
