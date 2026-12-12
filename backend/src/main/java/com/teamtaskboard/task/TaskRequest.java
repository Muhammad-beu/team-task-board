package com.teamtaskboard.task;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/** Body for creating or editing a task. */
public record TaskRequest(
        @NotBlank(message = "A task needs a title.")
        @Size(max = 200, message = "Keep the title under 200 characters.")
        String title,

        @Size(max = 2000, message = "Keep the description under 2000 characters.")
        String description,

        @NotBlank(message = "Pick who is doing the task.")
        String memberId,

        @NotNull(message = "Pick a column.")
        TaskStatus status) {
}
