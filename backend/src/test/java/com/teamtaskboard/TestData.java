package com.teamtaskboard;

import com.teamtaskboard.member.Member;
import com.teamtaskboard.task.Task;
import com.teamtaskboard.task.TaskStatus;
import java.time.Instant;

/** Small helpers so tests can build members and tasks in one line. */
public final class TestData {

    public static final Instant NOW = Instant.parse("2026-12-01T10:00:00Z");

    private TestData() {
    }

    public static Member member(String id) {
        return new Member(id, "Name " + id, "First " + id, id.toUpperCase(), "Role", "#FFFFFF", "#000000", 0);
    }

    public static Task task(String title, Member member, TaskStatus status) {
        return new Task(title, "", member, status, NOW);
    }
}
