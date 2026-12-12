package com.teamtaskboard.board;

import com.teamtaskboard.member.Member;
import com.teamtaskboard.task.Task;
import com.teamtaskboard.task.TaskStatus;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Task counts per column, overall and for each team member.
 * Pure logic with no database, so it is easy to unit test.
 */
public record BoardSummary(
        int total,
        Map<TaskStatus, Integer> byStatus,
        Map<String, Map<TaskStatus, Integer>> byMember) {

    public static BoardSummary of(List<Task> tasks, List<Member> members) {
        Map<TaskStatus, Integer> byStatus = emptyCounts();
        Map<String, Map<TaskStatus, Integer>> byMember = new LinkedHashMap<>();
        for (Member member : members) {
            byMember.put(member.getId(), emptyCounts());
        }

        for (Task task : tasks) {
            byStatus.merge(task.getStatus(), 1, Integer::sum);
            byMember.computeIfAbsent(task.getMember().getId(), id -> emptyCounts())
                    .merge(task.getStatus(), 1, Integer::sum);
        }
        return new BoardSummary(tasks.size(), byStatus, byMember);
    }

    public int count(TaskStatus status) {
        return byStatus.getOrDefault(status, 0);
    }

    private static Map<TaskStatus, Integer> emptyCounts() {
        Map<TaskStatus, Integer> counts = new EnumMap<>(TaskStatus.class);
        for (TaskStatus status : TaskStatus.values()) {
            counts.put(status, 0);
        }
        return counts;
    }
}
